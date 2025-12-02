<?php
/**
 * Backend Test File
 * Use this to verify PHP is working and backend is accessible
 */

// Enable CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// Return test response
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Backend is working correctly!',
    'php_version' => phpversion(),
    'server' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
    'timestamp' => date('Y-m-d H:i:s'),
    'timezone' => date_default_timezone_get()
]);
?>

