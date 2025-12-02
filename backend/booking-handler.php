<?php
/**
 * AL IMDAD TRAVELS - Booking Form Handler
 * Backend for Hostinger hPanel
 * 
 * This file handles booking form submissions for Hajj and Umrah packages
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
$packageType = htmlspecialchars(trim($input['packageType'] ?? ''), ENT_QUOTES, 'UTF-8');
$packageName = htmlspecialchars(trim($input['packageName'] ?? ''), ENT_QUOTES, 'UTF-8');
$packagePrice = htmlspecialchars(trim($input['packagePrice'] ?? ''), ENT_QUOTES, 'UTF-8');
$travelDate = htmlspecialchars(trim($input['travelDate'] ?? ''), ENT_QUOTES, 'UTF-8');
$adults = intval($input['adults'] ?? $input['travelers'] ?? 0);
$children = intval($input['children'] ?? 0);
$infants = intval($input['infants'] ?? 0);
$name = htmlspecialchars(trim($input['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$email = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars(trim($input['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
$passportNumber = htmlspecialchars(trim($input['passportNumber'] ?? ''), ENT_QUOTES, 'UTF-8');
$passportExpiry = htmlspecialchars(trim($input['passportExpiry'] ?? ''), ENT_QUOTES, 'UTF-8');
$specialRequirements = htmlspecialchars(trim($input['specialRequirements'] ?? ''), ENT_QUOTES, 'UTF-8');

// Additional fields for different service types
$departureCity = htmlspecialchars(trim($input['departureCity'] ?? ''), ENT_QUOTES, 'UTF-8');
$days = htmlspecialchars(trim($input['days'] ?? ''), ENT_QUOTES, 'UTF-8');
$hotelCategory = htmlspecialchars(trim($input['hotelCategory'] ?? ''), ENT_QUOTES, 'UTF-8');
$from = htmlspecialchars(trim($input['from'] ?? ''), ENT_QUOTES, 'UTF-8');
$to = htmlspecialchars(trim($input['to'] ?? ''), ENT_QUOTES, 'UTF-8');
$returnDate = htmlspecialchars(trim($input['returnDate'] ?? ''), ENT_QUOTES, 'UTF-8');
$tripType = htmlspecialchars(trim($input['tripType'] ?? ''), ENT_QUOTES, 'UTF-8');
$visaCountry = htmlspecialchars(trim($input['visaCountry'] ?? ''), ENT_QUOTES, 'UTF-8');
$destination = htmlspecialchars(trim($input['destination'] ?? ''), ENT_QUOTES, 'UTF-8');
$studyCountry = htmlspecialchars(trim($input['studyCountry'] ?? ''), ENT_QUOTES, 'UTF-8');
$lastQualification = htmlspecialchars(trim($input['lastQualification'] ?? ''), ENT_QUOTES, 'UTF-8');
$studyBudget = htmlspecialchars(trim($input['studyBudget'] ?? ''), ENT_QUOTES, 'UTF-8');

// Validate required fields
$errors = [];

if (empty($packageType)) {
    $errors[] = 'Package type is required';
}

if (empty($packageName)) {
    $errors[] = 'Package name is required';
}

// Travel date is optional for some services (except study-abroad)
if (empty($travelDate) && in_array(strtolower($packageType), ['hajj', 'umrah', 'flights', 'tours', 'visas'])) {
    $errors[] = 'Travel date is required';
}

if ($adults < 1) {
    $errors[] = 'At least one traveler is required';
}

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

// Passport fields only required for Hajj and Umrah
if (in_array(strtolower($packageType), ['hajj', 'umrah'])) {
    if (empty($passportNumber)) {
        $errors[] = 'Passport number is required';
    }
    if (empty($passportExpiry)) {
        $errors[] = 'Passport expiry date is required';
    }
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

// Calculate total passengers
$totalPassengers = $adults + $children + $infants;

// Calculate estimated total cost
$estimatedCost = 0;
if (!empty($packagePrice)) {
    $price = preg_replace('/[^0-9]/', '', $packagePrice);
    $estimatedCost = intval($price) * $adults + (intval($price) * 0.7 * $children);
}

// Prepare email content
$to = 'info@aitravelspk.com';
$subject = "🕌 New Booking Request - $packageType - $name";

// Create HTML email template
$emailBody = "
<!DOCTYPE html>
<html lang='en'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <title>New Booking Request</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .header {
            background: linear-gradient(135deg, #059669, #047857);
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
        .section {
            margin: 25px 0;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid #059669;
        }
        .section h3 {
            margin: 0 0 15px 0;
            color: #059669;
            font-size: 18px;
        }
        .field {
            margin: 15px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            border-bottom: 1px solid #e5e7eb;
        }
        .field:last-child {
            border-bottom: none;
        }
        .label {
            font-weight: bold;
            color: #1f2937;
            font-size: 14px;
        }
        .value {
            color: #374151;
            font-size: 16px;
            text-align: right;
        }
        .highlight {
            background: #d1fae5;
            border: 1px solid #059669;
            border-radius: 8px;
            padding: 15px;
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
        .badge {
            display: inline-block;
            background: #059669;
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .price-badge {
            background: #dc2626;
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
        <p style='margin: 10px 0 0 0; opacity: 0.9;'>New Booking Request</p>
    </div>
    
    <div class='content'>
        <div class='section'>
            <h3>📦 Package Details</h3>
            <div class='field'>
                <span class='label'>Package Type:</span>
                <span class='value'><span class='badge'>$packageType</span></span>
            </div>
            <div class='field'>
                <span class='label'>Package Name:</span>
                <span class='value'>$packageName</span>
            </div>
            <div class='field'>
                <span class='label'>Package Price:</span>
                <span class='value'><span class='badge price-badge'>$packagePrice</span></span>
            </div>
            <div class='field'>
                <span class='label'>Travel Date:</span>
                <span class='value'>$travelDate</span>
            </div>
        </div>
        
        <div class='section'>
            <h3>👥 Passenger Details</h3>
            <div class='field'>
                <span class='label'>Adults:</span>
                <span class='value'>$adults</span>
            </div>
            <div class='field'>
                <span class='label'>Children:</span>
                <span class='value'>$children</span>
            </div>
            <div class='field'>
                <span class='label'>Infants:</span>
                <span class='value'>$infants</span>
            </div>
            <div class='field'>
                <span class='label'>Total Passengers:</span>
                <span class='value'><strong>$totalPassengers</strong></span>
            </div>
            <div class='field'>
                <span class='label'>Estimated Total Cost:</span>
                <span class='value'><strong>PKR " . number_format($estimatedCost) . "</strong></span>
            </div>
        </div>
        
        <div class='section'>
            <h3>👤 Customer Information</h3>
            <div class='field'>
                <span class='label'>Full Name:</span>
                <span class='value'>$name</span>
            </div>
            <div class='field'>
                <span class='label'>Email Address:</span>
                <span class='value'>$email</span>
            </div>
            <div class='field'>
                <span class='label'>Phone Number:</span>
                <span class='value'>$phone</span>
            </div>
            " . (!empty($passportNumber) ? "
            <div class='field'>
                <span class='label'>Passport Number:</span>
                <span class='value'>$passportNumber</span>
            </div>
            " : "") . "
            " . (!empty($passportExpiry) ? "
            <div class='field'>
                <span class='label'>Passport Expiry:</span>
                <span class='value'>$passportExpiry</span>
            </div>
            " : "") . "
        </div>
        
        " . (!empty($departureCity) ? "
        <div class='section'>
            <h3>📍 Travel Details</h3>
            <div class='field'>
                <span class='label'>Departure City:</span>
                <span class='value'>$departureCity</span>
            </div>
            " . (!empty($days) ? "
            <div class='field'>
                <span class='label'>Duration:</span>
                <span class='value'>$days days</span>
            </div>
            " : "") . "
            " . (!empty($hotelCategory) ? "
            <div class='field'>
                <span class='label'>Hotel Category:</span>
                <span class='value'>$hotelCategory</span>
            </div>
            " : "") . "
        </div>
        " : "") . "
        
        " . (!empty($from) && !empty($to) ? "
        <div class='section'>
            <h3>✈️ Flight Details</h3>
            <div class='field'>
                <span class='label'>From:</span>
                <span class='value'>$from</span>
            </div>
            <div class='field'>
                <span class='label'>To:</span>
                <span class='value'>$to</span>
            </div>
            " . (!empty($returnDate) ? "
            <div class='field'>
                <span class='label'>Return Date:</span>
                <span class='value'>$returnDate</span>
            </div>
            " : "") . "
            " . (!empty($tripType) ? "
            <div class='field'>
                <span class='label'>Trip Type:</span>
                <span class='value'>$tripType</span>
            </div>
            " : "") . "
        </div>
        " : "") . "
        
        " . (!empty($visaCountry) ? "
        <div class='section'>
            <h3>🛂 Visa Details</h3>
            <div class='field'>
                <span class='label'>Country:</span>
                <span class='value'>$visaCountry</span>
            </div>
        </div>
        " : "") . "
        
        " . (!empty($destination) ? "
        <div class='section'>
            <h3>🌍 Tour Details</h3>
            <div class='field'>
                <span class='label'>Destination:</span>
                <span class='value'>$destination</span>
            </div>
            " . (!empty($days) ? "
            <div class='field'>
                <span class='label'>Duration:</span>
                <span class='value'>$days days</span>
            </div>
            " : "") . "
        </div>
        " : "") . "
        
        " . (!empty($studyCountry) ? "
        <div class='section'>
            <h3>🎓 Study Abroad Details</h3>
            <div class='field'>
                <span class='label'>Country:</span>
                <span class='value'>$studyCountry</span>
            </div>
            " . (!empty($lastQualification) ? "
            <div class='field'>
                <span class='label'>Last Qualification:</span>
                <span class='value'>$lastQualification</span>
            </div>
            " : "") . "
            " . (!empty($studyBudget) ? "
            <div class='field'>
                <span class='label'>Budget:</span>
                <span class='value'>$studyBudget</span>
            </div>
            " : "") . "
        </div>
        " : "") . "
        
        " . (!empty($specialRequirements) ? "
        <div class='highlight'>
            <h4>🎯 Special Requirements:</h4>
            <p>" . nl2br($specialRequirements) . "</p>
        </div>
        " : "") . "
        
        <div class='timestamp'>
            📅 Booking Request Submitted on: " . date('F j, Y \a\t g:i A T') . "
        </div>
    </div>
    
    <div class='footer'>
        <p>This booking request was submitted from the AL IMDAD TRAVELS website.</p>
        <p>Website: <a href='https://www.aitravels.com' style='color: #059669;'>www.aitravels.com</a></p>
        <p><strong>Please contact the customer within 2 hours to confirm the booking.</strong></p>
    </div>
</body>
</html>
";

// Prepare email headers
$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/html; charset=UTF-8';
    $headers[] = 'From: AL IMDAD TRAVELS <noreply@aitravels.com>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'X-Mailer: PHP/' . phpversion();
$headers[] = 'X-Priority: 1';
$headers[] = 'X-MSMail-Priority: High';

// Send email
$mailSent = mail($to, $subject, $emailBody, implode("\r\n", $headers));

// Log the booking request
$logData = [
    'timestamp' => date('Y-m-d H:i:s'),
    'type' => 'booking_request',
    'packageType' => $packageType,
    'packageName' => $packageName,
    'packagePrice' => $packagePrice,
    'travelDate' => $travelDate,
    'adults' => $adults,
    'children' => $children,
    'infants' => $infants,
    'totalPassengers' => $totalPassengers,
    'estimatedCost' => $estimatedCost,
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'passportNumber' => $passportNumber,
    'passportExpiry' => $passportExpiry,
    'specialRequirements' => $specialRequirements,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown',
    'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown'
];

// Save to log file
$logFile = __DIR__ . '/logs/booking_requests.log';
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
        'message' => 'Thank you for your booking request! We will contact you within 2 hours to confirm your booking.',
        'booking_id' => uniqid('BK_'),
        'timestamp' => date('Y-m-d H:i:s'),
        'estimated_cost' => $estimatedCost
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Sorry, there was an error processing your booking request. Please try again or contact us directly via phone/WhatsApp.',
        'error_code' => 'MAIL_FAILED'
    ]);
}
?>
