<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function respond(bool $success, string $message, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode(['success' => $success, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Invalid request method.', 405);
}

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
    respond(false, 'Please enter a valid name, email address and message.', 422);
}

if (strlen($name) > 100 || strlen($message) > 5000) {
    respond(false, 'Your name or message is too long.', 422);
}

$configFile = __DIR__ . '/mail-config.php';
$autoloadFile = dirname(__DIR__) . '/vendor/autoload.php';

if (!is_file($configFile) || !is_file($autoloadFile)) {
    error_log('Portfolio contact form: mail-config.php or PHPMailer is missing.');
    respond(false, 'Email service is not configured yet. Please check the server setup.', 500);
}

require_once $configFile;
require_once $autoloadFile;

try {
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = SMTP_HOST;
    $mail->SMTPAuth = true;
    $mail->Username = SMTP_USERNAME;
    $mail->Password = SMTP_PASSWORD;
    $mail->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = SMTP_PORT;
    $mail->CharSet = 'UTF-8';
    $mail->Timeout = 20;

    // The visitor does not need a password. The site uses its owner's SMTP credentials.
    $mail->setFrom(MAIL_FROM, 'Suvedha Portfolio');
    $mail->addAddress(MAIL_TO);
    $mail->addReplyTo($email, $name);

    $safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeEmail = htmlspecialchars($email, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));

    $mail->isHTML(true);
    $mail->Subject = 'New message from your portfolio website';
    $mail->Body = "<h2>New Portfolio Contact Message</h2>"
        . "<p><strong>Name:</strong> {$safeName}</p>"
        . "<p><strong>Email:</strong> {$safeEmail}</p>"
        . "<p><strong>Message:</strong><br>{$safeMessage}</p>";
    $mail->AltBody = "Name: {$name}\nEmail: {$email}\n\nMessage:\n{$message}";

    $mail->send();
    respond(true, 'Thank you! Your message has been sent successfully.');
} catch (\Throwable $exception) {
    error_log('Portfolio contact form email error: ' . ($mail->ErrorInfo ?? $exception->getMessage()));
    respond(false, 'Unable to send your message right now. Please try again later.', 500);
}
