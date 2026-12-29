<?php
// Zwraca nowe zadanie ALTCHA dla formularza (JSON). Bez cookies i bez zewnętrznych usług.
declare(strict_types=1);
define('PROFIT_FORM', true);
require __DIR__ . '/_lib/common.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') { http_response_code(405); header('Allow: GET'); exit; }
profit_headers();
header('Content-Type: application/json; charset=utf-8');
echo json_encode(altcha_create());
