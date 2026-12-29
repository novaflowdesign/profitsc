<?php
// Wspólne funkcje formularza: konfiguracja, ALTCHA (proof-of-work), limit zapytań, odpowiedzi.
// Konfiguracja leży POZA public_html: /domains/DOMENA/formularz-config.php (przykład w repo).
// Wymaga PHP 8.1+.
declare(strict_types=1);

if (!defined('PROFIT_FORM')) { http_response_code(403); exit; }

function profit_config(): array
{
    static $cfg = null;
    if ($cfg !== null) return $cfg;
    $path = getenv('PROFIT_FORM_CONFIG') ?: dirname(__DIR__, 2) . '/formularz-config.php';
    if (!is_file($path)) {
        error_log('[formularz] Brak pliku konfiguracyjnego: ' . $path);
        profit_fail(500, 'Formularz jest chwilowo niedostępny. Zadzwoń do nas.');
    }
    $cfg = require $path;
    $defaults = [
        'SMTP_PORT' => 587,
        'SMTP_SECURE' => 'tls',
        'MAIL_FROM_NAME' => 'Strona Profit S.C.',
        'RATE_LIMIT_PER_HOUR' => 5,
        'MIN_SECONDS' => 3,
        'DATA_DIR' => dirname(__DIR__, 2) . '/formularz-dane',
        'ALTCHA_MAX_NUMBER' => 50000,
        'ALTCHA_TTL' => 1200,
        'THANK_YOU_URL' => '/dziekujemy/',
        'ERROR_URL' => '/kontakt/?blad=1#wycena',
    ];
    $cfg = array_merge($defaults, is_array($cfg) ? $cfg : []);
    foreach (['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'MAIL_TO', 'SECRET_KEY'] as $k) {
        if (empty($cfg[$k])) {
            error_log('[formularz] Brak ustawienia: ' . $k);
            profit_fail(500, 'Formularz jest chwilowo niedostępny. Zadzwoń do nas.');
        }
    }
    $GLOBALS['PROFIT_ERROR_URL'] = (string) $cfg['ERROR_URL'];
    if (strlen((string) $cfg['SECRET_KEY']) < 32) {
        error_log('[formularz] SECRET_KEY jest za krótki (min. 32 znaki).');
        profit_fail(500, 'Formularz jest chwilowo niedostępny. Zadzwoń do nas.');
    }
    return $cfg;
}

function profit_wants_json(): bool
{
    return str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
}

function profit_headers(): void
{
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex, nofollow');
    header('X-Content-Type-Options: nosniff');
}

/** Błąd: JSON dla fetch(), przekierowanie dla zwykłego wysłania formularza. */
function profit_fail(int $code, string $message): never
{
    profit_headers();
    if (profit_wants_json() || ($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ' . ($GLOBALS['PROFIT_ERROR_URL'] ?? '/kontakt/?blad=1#wycena'), true, 303);
    }
    exit;
}

function profit_data_dir(): string
{
    $dir = rtrim((string) profit_config()['DATA_DIR'], '/');
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        error_log('[formularz] Nie można utworzyć katalogu danych: ' . $dir);
        profit_fail(500, 'Formularz jest chwilowo niedostępny. Zadzwoń do nas.');
    }
    return $dir;
}

/**
 * Prosty magazyn JSON z blokadą pliku. $fn dostaje tablicę i zwraca [nowaTablica, wynik].
 */
function profit_store(string $name, callable $fn): mixed
{
    $file = profit_data_dir() . '/' . $name . '.json';
    $fh = fopen($file, 'c+');
    if (!$fh) profit_fail(500, 'Formularz jest chwilowo niedostępny. Zadzwoń do nas.');
    flock($fh, LOCK_EX);
    $raw = stream_get_contents($fh);
    $data = $raw ? (json_decode($raw, true) ?: []) : [];
    [$data, $result] = $fn($data);
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($data));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    @chmod($file, 0600);
    return $result;
}

/** Skrót IP (HMAC), żeby nie przechowywać adresów wprost. Wpisy starsze niż 24 h są usuwane. */
function profit_ip_hash(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return hash_hmac('sha256', $ip, (string) profit_config()['SECRET_KEY']);
}

function profit_rate_limit_hit(): bool
{
    $limit = (int) profit_config()['RATE_LIMIT_PER_HOUR'];
    $key = profit_ip_hash();
    $now = time();
    return profit_store('limit', function (array $d) use ($key, $now, $limit) {
        foreach ($d as $k => $times) {
            $d[$k] = array_values(array_filter((array) $times, fn($t) => $t > $now - 86400));
            if (!$d[$k]) unset($d[$k]);
        }
        $recent = array_filter($d[$key] ?? [], fn($t) => $t > $now - 3600);
        if (count($recent) >= $limit) return [$d, true];
        $d[$key][] = $now;
        return [$d, false];
    });
}

// ---------- ALTCHA (zgodne z formatem altcha.org, bez zewnętrznych usług) ----------

function altcha_create(): array
{
    $cfg = profit_config();
    $max = (int) $cfg['ALTCHA_MAX_NUMBER'];
    $salt = bin2hex(random_bytes(12)) . '?expires=' . (time() + (int) $cfg['ALTCHA_TTL']);
    $number = random_int(0, $max);
    $challenge = hash('sha256', $salt . $number);
    return [
        'algorithm' => 'SHA-256',
        'challenge' => $challenge,
        'maxnumber' => $max,
        'salt' => $salt,
        'signature' => hash_hmac('sha256', $challenge, (string) $cfg['SECRET_KEY']),
    ];
}

function altcha_verify(string $payload): bool
{
    $json = base64_decode($payload, true);
    if ($json === false) return false;
    $p = json_decode($json, true);
    if (!is_array($p)) return false;
    foreach (['algorithm', 'challenge', 'number', 'salt', 'signature'] as $k) {
        if (!isset($p[$k])) return false;
    }
    if ($p['algorithm'] !== 'SHA-256' || !is_numeric($p['number'])) return false;
    $parts = explode('?', (string) $p['salt'], 2);
    parse_str($parts[1] ?? '', $params);
    $expires = (int) ($params['expires'] ?? 0);
    if ($expires < time()) return false;
    $expected = hash('sha256', $p['salt'] . (int) $p['number']);
    if (!hash_equals($expected, (string) $p['challenge'])) return false;
    $sig = hash_hmac('sha256', (string) $p['challenge'], (string) profit_config()['SECRET_KEY']);
    if (!hash_equals($sig, (string) $p['signature'])) return false;
    // Każde zadanie można wykorzystać tylko raz.
    $challenge = (string) $p['challenge'];
    $now = time();
    return profit_store('altcha', function (array $d) use ($challenge, $expires, $now) {
        $d = array_filter($d, fn($exp) => $exp > $now);
        if (isset($d[$challenge])) return [$d, false];
        $d[$challenge] = $expires;
        return [$d, true];
    });
}
