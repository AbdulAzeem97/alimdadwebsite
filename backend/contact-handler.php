<?php
/**
 * AL IMDAD TRAVELS - Contact Form Handler
 * Backend for Hostinger hPanel
 * 
 * This file handles contact form submissions and sends emails
 * to info@kubixcreative.com
 */

// Enable CORS for cross-origin requests
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed. Only POST requests are accepted.'
    ]);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

// Validate input
if (!$input) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid JSON data received.'
    ]);
    exit;
}

// Extract and sanitize form data
$name = htmlspecialchars(trim($input['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$email = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars(trim($input['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
$service = htmlspecialchars(trim($input['service'] ?? ''), ENT_QUOTES, 'UTF-8');
$preferredContact = htmlspecialchars(trim($input['preferredContact'] ?? ''), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($input['message'] ?? ''), ENT_QUOTES, 'UTF-8');

// Validate required fields
$errors = [];

if (empty($name)) {
    $errors[] = 'Name is required';
}

if (empty($email)) {
    $errors[] = 'Email is required';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address';
}

if (empty($phone)) {
    $errors[] = 'Phone number is required';
}

if (empty($message)) {
    $errors[] = 'Message is required';
}

// Check for errors
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Validation failed',
        'errors' => $errors
    ]);
    exit;
}

// Additional validation
if (strlen($name) > 100) {
    $errors[] = 'Name is too long (maximum 100 characters)';
}

if (strlen($phone) > 20) {
    $errors[] = 'Phone number is too long (maximum 20 characters)';
}

if (strlen($message) > 2000) {
    $errors[] = 'Message is too long (maximum 2000 characters)';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Validation failed',
        'errors' => $errors
    ]);
    exit;
}

// Prepare email content
$to = 'info@kubixcreative.com';
$subject = "🕌 New Contact Form Submission - $name";

// Create HTML email template
$emailBody = "
<!DOCTYPE html>
<html lang='en'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <title>New Contact Form Submission</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .header {
            background: linear-gradient(135deg, #f59e0b, #d97706);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
            margin-bottom: 0;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: bold;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .field {
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid #f59e0b;
        }
        .label {
            font-weight: bold;
            color: #1f2937;
            display: block;
            margin-bottom: 5px;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .value {
            color: #374151;
            font-size: 16px;
        }
        .message-box {
            background: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 14px;
        }
        .service-badge {
            display: inline-block;
            background: #10b981;
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .contact-badge {
            display: inline-block;
            background: #3b82f6;
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .timestamp {
            background: #f3f4f6;
            padding: 10px;
            border-radius: 5px;
            text-align: center;
            margin-top: 20px;
            font-size: 12px;
            color: #6b7280;
        }
    </style>
</head>
<body>
    <div class='header'>
        <h1>🕌 AL IMDAD TRAVELS</h1>
        <p style='margin: 10px 0 0 0; opacity: 0.9;'>New Contact Form Submission</p>
    </div>
    
    <div class='content'>
        <div class='field'>
            <span class='label'>👤 Customer Name</span>
            <div class='value'>$name</div>
        </div>
        
        <div class='field'>
            <span class='label'>📧 Email Address</span>
            <div class='value'>$email</div>
        </div>
        
        <div class='field'>
            <span class='label'>📞 Phone Number</span>
            <div class='value'>$phone</div>
        </div>
        
        <div class='field'>
            <span class='label'>🎯 Service Interest</span>
            <div class='value'>
                <span class='service-badge'>$service</span>
            </div>
        </div>
        
        <div class='field'>
            <span class='label'>📱 Preferred Contact Method</span>
            <div class='value'>
                <span class='contact-badge'>$preferredContact</span>
            </div>
        </div>
        
        <div class='message-box'>
            <span class='label'>💬 Customer Message</span>
            <div class='value' style='margin-top: 10px; white-space: pre-wrap;'>" . nl2br($message) . "</div>
        </div>
        
        <div class='timestamp'>
            📅 Submitted on: " . date('F j, Y \a\t g:i A T') . "
        </div>
    </div>
    
    <div class='footer'>
        <p>This message was sent from the AL IMDAD TRAVELS website contact form.</p>
        <p>Website: <a href='https://alimdad.kubixcreative.com' style='color: #f59e0b;'>alimdad.kubixcreative.com</a></p>
    </div>
</body>
</html>
";

// Prepare email headers
$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/html; charset=UTF-8';
$headers[] = 'From: AL IMDAD TRAVELS <noreply@alimdad.kubixcreative.com>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'X-Mailer: PHP/' . phpversion();
$headers[] = 'X-Priority: 1';
$headers[] = 'X-MSMail-Priority: High';

// Send email
$mailSent = mail($to, $subject, $emailBody, implode("\r\n", $headers));

// Log the submission (optional)
$logData = [
    'timestamp' => date('Y-m-d H:i:s'),
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'service' => $service,
    'preferredContact' => $preferredContact,
    'message' => $message,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown',
    'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown'
];

// Save to log file (optional)
$logFile = __DIR__ . '/logs/contact_submissions.log';
$logDir = dirname($logFile);

if (!is_dir($logDir)) {
    mkdir($logDir, 0755, true);
}

file_put_contents($logFile, json_encode($logData) . "\n", FILE_APPEND | LOCK_EX);

// Send response
if ($mailSent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for contacting us! We will get back to you within 24 hours.',
        'submission_id' => uniqid('AL_'),
        'timestamp' => date('Y-m-d H:i:s')
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Sorry, there was an error sending your message. Please try again or contact us directly via phone/WhatsApp.',
        'error_code' => 'MAIL_FAILED'
    ]);
}
?>
