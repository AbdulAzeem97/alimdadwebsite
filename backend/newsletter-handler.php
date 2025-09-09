<?php
/**
 * AL IMDAD TRAVELS - Newsletter Subscription Handler
 * Backend for Hostinger hPanel
 * 
 * This file handles newsletter subscriptions and email marketing
 */

// Enable CORS for cross-origin requests
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// Include database configuration
require_once __DIR__ . '/config/database.php';

// Handle different HTTP methods
switch ($_SERVER['REQUEST_METHOD']) {
    case 'POST':
        handleSubscribe();
        break;
    case 'DELETE':
        handleUnsubscribe();
        break;
    case 'GET':
        handleGetSubscribers();
        break;
    default:
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
        break;
}

function handleSubscribe() {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    if (!$input) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid JSON data received.'
        ]);
        return;
    }
    
    // Extract and sanitize data
    $email = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $name = htmlspecialchars(trim($input['name'] ?? ''), ENT_QUOTES, 'UTF-8');
    
    // Validate email
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Please enter a valid email address.'
        ]);
        return;
    }
    
    try {
        $db = getDB();
        
        // Check if already subscribed
        $stmt = $db->prepare("SELECT id, status FROM newsletter_subscribers WHERE email = ?");
        $stmt->execute([$email]);
        $existing = $stmt->fetch();
        
        if ($existing) {
            if ($existing['status'] === 'active') {
                http_response_code(409);
                echo json_encode([
                    'success' => false,
                    'message' => 'This email is already subscribed to our newsletter.'
                ]);
                return;
            } else {
                // Reactivate subscription
                $stmt = $db->prepare("UPDATE newsletter_subscribers SET status = 'active', name = ?, subscribed_at = CURRENT_TIMESTAMP WHERE email = ?");
                $stmt->execute([$name, $email]);
                
                // Send welcome back email
                sendWelcomeEmail($email, $name, true);
                
                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'message' => 'Welcome back! Your newsletter subscription has been reactivated.',
                    'subscriber_id' => $existing['id']
                ]);
                return;
            }
        }
        
        // Insert new subscriber
        $stmt = $db->prepare("INSERT INTO newsletter_subscribers (email, name) VALUES (?, ?)");
        $stmt->execute([$email, $name]);
        $subscriberId = $db->lastInsertId();
        
        // Send welcome email
        sendWelcomeEmail($email, $name, false);
        
        // Log subscription
        logSubscription($email, $name, 'subscribe');
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you for subscribing to our newsletter! You will receive updates about our latest packages and offers.',
            'subscriber_id' => $subscriberId
        ]);
        
    } catch (Exception $e) {
        error_log("Newsletter subscription error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Sorry, there was an error processing your subscription. Please try again later.'
        ]);
    }
}

function handleUnsubscribe() {
    // Get email from query parameter or JSON body
    $email = '';
    
    if (isset($_GET['email'])) {
        $email = filter_var(trim($_GET['email']), FILTER_SANITIZE_EMAIL);
    } else {
        $input = json_decode(file_get_contents('php://input'), true);
        $email = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    }
    
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Please provide a valid email address.'
        ]);
        return;
    }
    
    try {
        $db = getDB();
        
        // Check if subscriber exists
        $stmt = $db->prepare("SELECT id, name, status FROM newsletter_subscribers WHERE email = ?");
        $stmt->execute([$email]);
        $subscriber = $stmt->fetch();
        
        if (!$subscriber) {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Email address not found in our newsletter list.'
            ]);
            return;
        }
        
        if ($subscriber['status'] === 'unsubscribed') {
            http_response_code(409);
            echo json_encode([
                'success' => false,
                'message' => 'This email is already unsubscribed from our newsletter.'
            ]);
            return;
        }
        
        // Unsubscribe
        $stmt = $db->prepare("UPDATE newsletter_subscribers SET status = 'unsubscribed' WHERE email = ?");
        $stmt->execute([$email]);
        
        // Send unsubscribe confirmation email
        sendUnsubscribeEmail($email, $subscriber['name']);
        
        // Log unsubscription
        logSubscription($email, $subscriber['name'], 'unsubscribe');
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'You have been successfully unsubscribed from our newsletter. We\'re sorry to see you go!'
        ]);
        
    } catch (Exception $e) {
        error_log("Newsletter unsubscription error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Sorry, there was an error processing your unsubscription. Please try again later.'
        ]);
    }
}

function handleGetSubscribers() {
    // This endpoint should be protected with authentication in production
    // For now, we'll return basic stats
    
    try {
        $db = getDB();
        
        $stmt = $db->query("SELECT COUNT(*) as total FROM newsletter_subscribers WHERE status = 'active'");
        $activeCount = $stmt->fetch()['total'];
        
        $stmt = $db->query("SELECT COUNT(*) as total FROM newsletter_subscribers WHERE status = 'unsubscribed'");
        $unsubscribedCount = $stmt->fetch()['total'];
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'data' => [
                'active_subscribers' => intval($activeCount),
                'unsubscribed' => intval($unsubscribedCount),
                'total_subscribers' => intval($activeCount) + intval($unsubscribedCount)
            ]
        ]);
        
    } catch (Exception $e) {
        error_log("Get subscribers error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error retrieving subscriber statistics.'
        ]);
    }
}

function sendWelcomeEmail($email, $name, $isReactivation = false) {
    $subject = $isReactivation ? 
        "🕌 Welcome Back to AL IMDAD TRAVELS Newsletter!" : 
        "🕌 Welcome to AL IMDAD TRAVELS Newsletter!";
    
    $welcomeMessage = $isReactivation ? 
        "Welcome back to AL IMDAD TRAVELS! We're excited to have you back in our newsletter family." :
        "Welcome to AL IMDAD TRAVELS! Thank you for subscribing to our newsletter.";
    
    $emailBody = "
    <!DOCTYPE html>
    <html lang='en'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Welcome to AL IMDAD TRAVELS Newsletter</title>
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
            .welcome-message {
                font-size: 18px;
                color: #1f2937;
                margin-bottom: 25px;
            }
            .features {
                background: #fef3c7;
                border: 1px solid #f59e0b;
                border-radius: 8px;
                padding: 20px;
                margin: 25px 0;
            }
            .features h3 {
                color: #92400e;
                margin-top: 0;
            }
            .features ul {
                margin: 15px 0;
                padding-left: 20px;
            }
            .features li {
                margin: 8px 0;
                color: #78350f;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
                color: #6b7280;
                font-size: 14px;
            }
            .unsubscribe-link {
                color: #6b7280;
                text-decoration: none;
            }
            .unsubscribe-link:hover {
                color: #f59e0b;
            }
        </style>
    </head>
    <body>
        <div class='header'>
            <h1>🕌 AL IMDAD TRAVELS</h1>
            <p style='margin: 10px 0 0 0; opacity: 0.9;'>Newsletter Subscription</p>
        </div>
        
        <div class='content'>
            <div class='welcome-message'>
                <p>Dear " . htmlspecialchars($name) . ",</p>
                <p>$welcomeMessage</p>
            </div>
            
            <div class='features'>
                <h3>🎯 What You'll Receive:</h3>
                <ul>
                    <li><strong>Latest Hajj & Umrah Packages</strong> - Exclusive deals and early bird offers</li>
                    <li><strong>Travel Tips & Guidelines</strong> - Important information for your journey</li>
                    <li><strong>Visa Updates</strong> - Latest visa requirements and processing times</li>
                    <li><strong>Special Offers</strong> - Discounted rates and promotional packages</li>
                    <li><strong>Travel Stories</strong> - Inspiring experiences from our pilgrims</li>
                </ul>
            </div>
            
            <p>Stay connected with us for the best travel experiences and spiritual journeys!</p>
            
            <p><strong>Best regards,</strong><br>
            AL IMDAD TRAVELS Team</p>
        </div>
        
        <div class='footer'>
            <p>This email was sent to $email</p>
            <p>Website: <a href='https://alimdad.kubixcreative.com' style='color: #f59e0b;'>alimdad.kubixcreative.com</a></p>
            <p><a href='https://alimdad.kubixcreative.com/api/newsletter?email=$email' class='unsubscribe-link'>Unsubscribe from this newsletter</a></p>
        </div>
    </body>
    </html>
    ";
    
    $headers = [];
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = 'Content-type: text/html; charset=UTF-8';
    $headers[] = 'From: AL IMDAD TRAVELS <noreply@alimdad.kubixcreative.com>';
    $headers[] = 'Reply-To: info@kubixcreative.com';
    $headers[] = 'X-Mailer: PHP/' . phpversion();
    
    return mail($email, $subject, $emailBody, implode("\r\n", $headers));
}

function sendUnsubscribeEmail($email, $name) {
    $subject = "🕌 Unsubscribed from AL IMDAD TRAVELS Newsletter";
    
    $emailBody = "
    <!DOCTYPE html>
    <html lang='en'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Unsubscribed from Newsletter</title>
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
                background: linear-gradient(135deg, #6b7280, #4b5563);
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
            .message {
                font-size: 16px;
                color: #1f2937;
                margin-bottom: 25px;
            }
            .resubscribe {
                background: #fef3c7;
                border: 1px solid #f59e0b;
                border-radius: 8px;
                padding: 20px;
                margin: 25px 0;
                text-align: center;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
                color: #6b7280;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class='header'>
            <h1>🕌 AL IMDAD TRAVELS</h1>
            <p style='margin: 10px 0 0 0; opacity: 0.9;'>Newsletter Unsubscription</p>
        </div>
        
        <div class='content'>
            <div class='message'>
                <p>Dear " . htmlspecialchars($name) . ",</p>
                <p>You have been successfully unsubscribed from our newsletter.</p>
                <p>We're sorry to see you go! If you change your mind, you can always resubscribe to receive our latest updates and offers.</p>
            </div>
            
            <div class='resubscribe'>
                <h3>💡 Changed Your Mind?</h3>
                <p>You can resubscribe anytime to receive our latest packages and offers!</p>
                <p>Visit our website to stay updated with the latest travel opportunities.</p>
            </div>
            
            <p><strong>Best regards,</strong><br>
            AL IMDAD TRAVELS Team</p>
        </div>
        
        <div class='footer'>
            <p>Website: <a href='https://alimdad.kubixcreative.com' style='color: #f59e0b;'>alimdad.kubixcreative.com</a></p>
        </div>
    </body>
    </html>
    ";
    
    $headers = [];
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = 'Content-type: text/html; charset=UTF-8';
    $headers[] = 'From: AL IMDAD TRAVELS <noreply@alimdad.kubixcreative.com>';
    $headers[] = 'Reply-To: info@kubixcreative.com';
    $headers[] = 'X-Mailer: PHP/' . phpversion();
    
    return mail($email, $subject, $emailBody, implode("\r\n", $headers));
}

function logSubscription($email, $name, $action) {
    $logData = [
        'timestamp' => date('Y-m-d H:i:s'),
        'action' => $action,
        'email' => $email,
        'name' => $name,
        'ip' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown',
        'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown'
    ];
    
    $logFile = __DIR__ . '/logs/newsletter_activity.log';
    $logDir = dirname($logFile);
    
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    file_put_contents($logFile, json_encode($logData) . "\n", FILE_APPEND | LOCK_EX);
}
?>
