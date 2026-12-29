<?php
// Obsługa formularza wyceny: walidacja, ochrona przed spamem, wysyłka przez SMTP (PHPMailer).
// Hasła i adresy: plik formularz-config.php poza public_html (przykład: formularz-config.example.php).
declare(strict_types=1);
define('PROFIT_FORM', true);
require __DIR__ . '/_lib/common.php';
require __DIR__ . '/_lib/PHPMailer/Exception.php';
require __DIR__ . '/_lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/_lib/PHPMailer/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as MailException;

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit;
}
$cfg = profit_config();

// Wysłane z tej samej strony (jeśli przeglądarka podaje Origin).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== ($_SERVER['HTTP_HOST'] ?? '')) {
    profit_fail(403, 'Nieprawidłowe źródło formularza.');
}

/** Tekst jednowierszowy: bez znaków sterujących i końców linii (ochrona przed wstrzyknięciem nagłówków). */
function line(string $key, int $max): string
{
    $v = (string) ($_POST[$key] ?? '');
    $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v) ?? '';
    $v = trim(preg_replace('/\s+/u', ' ', $v) ?? '');
    return mb_substr($v, 0, $max);
}
/** Tekst wielowierszowy: zostawia końce linii, usuwa inne znaki sterujące. */
function text(string $key, int $max): string
{
    $v = str_replace("\r\n", "\n", (string) ($_POST[$key] ?? ''));
    $v = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $v) ?? '';
    return mb_substr(trim($v), 0, $max);
}

// 1. Pułapki na boty: ukryte pole i zbyt szybkie wysłanie. Botowi udajemy sukces.
$honeypot = (string) ($_POST['www'] ?? '');
$started = (int) ($_POST['t'] ?? 0);
$tooFast = $started <= 0 || (time() - $started) < (int) $cfg['MIN_SECONDS'];
if ($honeypot !== '' || $tooFast) {
    error_log('[formularz] Odrzucono: ' . ($honeypot !== '' ? 'honeypot' : 'za szybko'));
    profit_success($cfg);
}

// 2. ALTCHA
if (!altcha_verify((string) ($_POST['altcha'] ?? ''))) {
    profit_fail(400, 'Nie udało się potwierdzić, że formularz wysyła człowiek. Odśwież stronę i spróbuj ponownie albo zadzwoń.');
}

// 3. Walidacja pól
$rodzaj = (string) ($_POST['rodzaj'] ?? '');
$zakres = text('zakres', 2000);
$miejscowosc = line('miejscowosc', 100);
$imie = line('imie', 80);
$kontakt = line('kontakt', 120);
$strona = line('strona', 200);

$errors = [];
if (!in_array($rodzaj, ['firma', 'dom'], true)) $errors[] = 'wybierz, czy wycena jest dla firmy czy dla domu lub mieszkania';
if (mb_strlen($zakres) < 5) $errors[] = 'opisz krótko, co chcesz zrobić';
if (mb_strlen($miejscowosc) < 2) $errors[] = 'podaj miejscowość';
if (mb_strlen($imie) < 2) $errors[] = 'podaj imię';

$email = '';
if (str_contains($kontakt, '@')) {
    $email = filter_var($kontakt, FILTER_VALIDATE_EMAIL) ?: '';
    if ($email === '') $errors[] = 'sprawdź adres e-mail';
} else {
    $digits = preg_replace('/\D+/', '', $kontakt) ?? '';
    if (!preg_match('/^[0-9 +()\-]+$/', $kontakt) || strlen($digits) < 9 || strlen($digits) > 15) {
        $errors[] = 'podaj numer telefonu (min. 9 cyfr) albo adres e-mail';
    }
}
if (preg_match_all('~https?://|www\.~i', $zakres) > 1) $errors[] = 'usuń linki z opisu (możesz podać jeden)';

if ($errors) profit_fail(422, 'Popraw formularz: ' . implode('; ', $errors) . '.');

// 4. Limit zapytań z jednego adresu IP
if (profit_rate_limit_hit()) {
    profit_fail(429, 'Wysłano już kilka zapytań z tego adresu. Spróbuj za godzinę albo zadzwoń.');
}

// 5. Wysyłka
$rodzajTxt = $rodzaj === 'firma' ? 'firma lub gabinet' : 'dom lub mieszkanie';
$body = "Nowe zapytanie ze strony\n\n"
    . "Wycena dla: {$rodzajTxt}\n"
    . "Imię: {$imie}\n"
    . "Kontakt: {$kontakt}\n"
    . "Miejscowość: {$miejscowosc}\n\n"
    . "Co chce zrobić:\n{$zakres}\n\n"
    . "---\nStrona: {$strona}\nWysłano: " . date('Y-m-d H:i') . "\n";

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host = (string) $cfg['SMTP_HOST'];
    $mail->Port = (int) $cfg['SMTP_PORT'];
    $mail->SMTPAuth = true;
    $mail->Username = (string) $cfg['SMTP_USER'];
    $mail->Password = (string) $cfg['SMTP_PASS'];
    $mail->SMTPSecure = $cfg['SMTP_SECURE'] === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->Timeout = 15;
    $mail->setFrom((string) $cfg['MAIL_FROM'], (string) $cfg['MAIL_FROM_NAME']);
    foreach ((array) $cfg['MAIL_TO'] as $to) $mail->addAddress((string) $to);
    if ($email !== '') $mail->addReplyTo($email, $imie);
    $mail->Subject = 'Zapytanie: ' . $rodzajTxt . ', ' . $miejscowosc . ' (' . $imie . ')';
    $mail->Body = $body;
    $mail->isHTML(false);
    $mail->send();
} catch (MailException $e) {
    error_log('[formularz] Błąd wysyłki: ' . $mail->ErrorInfo);
    profit_fail(502, 'Nie udało się wysłać wiadomości. Zadzwoń do nas albo spróbuj za chwilę.');
}

profit_success($cfg);

function profit_success(array $cfg): never
{
    profit_headers();
    if (profit_wants_json()) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => true, 'redirect' => $cfg['THANK_YOU_URL']]);
    } else {
        header('Location: ' . $cfg['THANK_YOU_URL'], true, 303);
    }
    exit;
}
