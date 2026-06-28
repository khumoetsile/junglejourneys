<?php
/**
 * Upload to cPanel: public_html/mail-bridge.php
 */
header('Content-Type: application/json');

$allowedOrigins = [
    'https://junglejourneys.co.bw',
    'https://www.junglejourneys.co.bw',
    'http://localhost:5000',
    'http://127.0.0.1:5000',
];

$secret = 'jj-mail-bridge-2026-K7xP9mN2vQ';

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
$sameSite = in_array($host, ['junglejourneys.co.bw', 'www.junglejourneys.co.bw'], true);
if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: {$origin}");
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$data = $_POST;
if (empty($data)) {
    $raw = file_get_contents('php://input');
    if (is_string($raw) && $raw !== '') {
        parse_str($raw, $parsed);
        if (is_array($parsed)) {
            $data = $parsed;
        }
    }
}

$tokenValid = ($data['token'] ?? '') === $secret;
$originAllowed = in_array($origin, $allowedOrigins, true);

if (!$tokenValid && !$originAllowed && !$sameSite) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$to = filter_var($data['to'] ?? 'info@junglejourneys.co.bw', FILTER_VALIDATE_EMAIL);
$from = filter_var($data['from'] ?? 'notifications@junglejourneys.co.bw', FILTER_VALIDATE_EMAIL);
$replyTo = filter_var($data['replyTo'] ?? '', FILTER_VALIDATE_EMAIL);
$subject = trim($data['subject'] ?? 'Contact Form Message');
$text = $data['text'] ?? '';
$html = $data['html'] ?? nl2br(htmlspecialchars($text, ENT_QUOTES, 'UTF-8'));

if (!$to || !$from || $subject === '' || $text === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

$boundary = md5((string) time());
$headers = [
    "From: Jungle Journeys Website <{$from}>",
    "MIME-Version: 1.0",
    "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
];

if ($replyTo) {
    $headers[] = "Reply-To: {$replyTo}";
}

$body = "--{$boundary}\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$body .= $text . "\r\n\r\n";
$body .= "--{$boundary}\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n\r\n";
$body .= $html . "\r\n\r\n";
$body .= "--{$boundary}--";

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'mail() failed']);
    exit;
}

echo json_encode(['success' => true]);
