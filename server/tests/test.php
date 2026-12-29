<?php
// Testy ALTCHA i limitu zapytań (CI: php server/tests/test.php). Bez wysyłki maili.
declare(strict_types=1);
define('PROFIT_FORM', true);

$tmp = sys_get_temp_dir() . '/profit-test-' . bin2hex(random_bytes(4));
mkdir($tmp);
file_put_contents("$tmp/config.php", '<?php return ' . var_export([
    'SMTP_HOST' => 'localhost', 'SMTP_USER' => 'x', 'SMTP_PASS' => 'x', 'MAIL_FROM' => 'a@b.pl', 'MAIL_TO' => ['a@b.pl'],
    'SECRET_KEY' => str_repeat('k', 40), 'DATA_DIR' => "$tmp/dane", 'ALTCHA_MAX_NUMBER' => 2000, 'RATE_LIMIT_PER_HOUR' => 2,
], true) . ';');
putenv("PROFIT_FORM_CONFIG=$tmp/config.php");
require __DIR__ . '/../_lib/common.php';

$fails = 0;
function check(string $name, bool $ok): void { global $fails; echo ($ok ? 'ok   ' : 'FAIL ') . $name . PHP_EOL; if (!$ok) $fails++; }
function solve(array $c): array {
    for ($n = 0; $n <= $c['maxnumber']; $n++) if (hash('sha256', $c['salt'] . $n) === $c['challenge']) break;
    return ['algorithm' => $c['algorithm'], 'challenge' => $c['challenge'], 'number' => $n, 'salt' => $c['salt'], 'signature' => $c['signature']];
}
$enc = fn(array $p) => base64_encode(json_encode($p));

$c = altcha_create();
$p = solve($c);
check('poprawne rozwiązanie przechodzi', altcha_verify($enc($p)));
check('ponowne użycie jest odrzucane', !altcha_verify($enc($p)));
$p2 = solve(altcha_create()); $p2['number']++;
check('zła liczba jest odrzucana', !altcha_verify($enc($p2)));
$p3 = solve(altcha_create()); $p3['signature'] = str_repeat('0', 64);
check('zły podpis jest odrzucany', !altcha_verify($enc($p3)));
$salt = bin2hex(random_bytes(4)) . '?expires=' . (time() - 10);
$ch = hash('sha256', $salt . '5');
check('wygasłe zadanie jest odrzucane', !altcha_verify($enc(['algorithm' => 'SHA-256', 'challenge' => $ch, 'number' => 5, 'salt' => $salt, 'signature' => hash_hmac('sha256', $ch, str_repeat('k', 40))])));
check('śmieci są odrzucane', !altcha_verify('nie-base64!!') && !altcha_verify(base64_encode('[]')));

$_SERVER['REMOTE_ADDR'] = '203.0.113.5';
check('limit: 1. zapytanie', !profit_rate_limit_hit());
check('limit: 2. zapytanie', !profit_rate_limit_hit());
check('limit: 3. zapytanie zablokowane', profit_rate_limit_hit());
check('limit: plik nie zawiera adresu IP', !str_contains((string) file_get_contents("$tmp/dane/limit.json"), '203.0.113.5'));

array_map('unlink', glob("$tmp/dane/*") ?: []);
@rmdir("$tmp/dane"); @unlink("$tmp/config.php"); @rmdir($tmp);
echo $fails ? "\n$fails błędów\n" : "\nWszystko ok\n";
exit($fails ? 1 : 0);
