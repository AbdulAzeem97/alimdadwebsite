<?php
/**
 * AL IMDAD TRAVELS - Admin Panel
 * Backend for Hostinger hPanel
 * 
 * This file provides an admin interface for managing submissions and data
 */

session_start();

// Simple authentication (replace with proper authentication in production)
$admin_username = 'admin';
$admin_password = 'alimdad2025'; // Change this to a secure password

// Check if user is logged in
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    // Handle login
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $username = $_POST['username'] ?? '';
        $password = $_POST['password'] ?? '';
        
        if ($username === $admin_username && $password === $admin_password) {
            $_SESSION['admin_logged_in'] = true;
            header('Location: ' . $_SERVER['PHP_SELF']);
            exit;
        } else {
            $error = 'Invalid username or password';
        }
    }
    
    // Show login form
    ?>
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AL IMDAD TRAVELS - Admin Login</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #f59e0b, #d97706);
                margin: 0;
                padding: 20px;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .login-container {
                background: white;
                padding: 40px;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                width: 100%;
                max-width: 400px;
            }
            .logo {
                text-align: center;
                margin-bottom: 30px;
            }
            .logo h1 {
                color: #f59e0b;
                margin: 0;
                font-size: 24px;
            }
            .form-group {
                margin-bottom: 20px;
            }
            label {
                display: block;
                margin-bottom: 5px;
                color: #374151;
                font-weight: 500;
            }
            input[type="text"], input[type="password"] {
                width: 100%;
                padding: 12px;
                border: 2px solid #e5e7eb;
                border-radius: 8px;
                font-size: 16px;
                box-sizing: border-box;
            }
            input[type="text"]:focus, input[type="password"]:focus {
                outline: none;
                border-color: #f59e0b;
            }
            .btn {
                width: 100%;
                padding: 12px;
                background: linear-gradient(135deg, #f59e0b, #d97706);
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 600;
                cursor: pointer;
                transition: transform 0.2s;
            }
            .btn:hover {
                transform: translateY(-2px);
            }
            .error {
                color: #dc2626;
                background: #fef2f2;
                padding: 10px;
                border-radius: 5px;
                margin-bottom: 20px;
                border: 1px solid #fecaca;
            }
        </style>
    </head>
    <body>
        <div class="login-container">
            <div class="logo">
                <h1>🕌 AL IMDAD TRAVELS</h1>
                <p>Admin Panel</p>
            </div>
            
            <?php if (isset($error)): ?>
                <div class="error"><?php echo htmlspecialchars($error); ?></div>
            <?php endif; ?>
            
            <form method="POST">
                <div class="form-group">
                    <label for="username">Username:</label>
                    <input type="text" id="username" name="username" required>
                </div>
                
                <div class="form-group">
                    <label for="password">Password:</label>
                    <input type="password" id="password" name="password" required>
                </div>
                
                <button type="submit" class="btn">Login</button>
            </form>
        </div>
    </body>
    </html>
    <?php
    exit;
}

// Include database configuration
require_once __DIR__ . '/../config/database.php';

// Handle logout
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: ' . $_SERVER['PHP_SELF']);
    exit;
}

// Get statistics
try {
    $db = getDB();
    
    // Contact form submissions
    $stmt = $db->query("SELECT COUNT(*) as count FROM contacts");
    $contactCount = $stmt->fetch()['count'];
    
    // Booking requests
    $stmt = $db->query("SELECT COUNT(*) as count FROM bookings");
    $bookingCount = $stmt->fetch()['count'];
    
    // Newsletter subscribers
    $stmt = $db->query("SELECT COUNT(*) as count FROM newsletter_subscribers WHERE status = 'active'");
    $subscriberCount = $stmt->fetch()['count'];
    
    // Recent submissions
    $stmt = $db->query("SELECT * FROM contacts ORDER BY created_at DESC LIMIT 10");
    $recentContacts = $stmt->fetchAll();
    
    $stmt = $db->query("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 10");
    $recentBookings = $stmt->fetchAll();
    
} catch (Exception $e) {
    $error = "Database connection failed: " . $e->getMessage();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AL IMDAD TRAVELS - Admin Panel</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f8f9fa;
            color: #333;
        }
        
        .header {
            background: linear-gradient(135deg, #f59e0b, #d97706);
            color: white;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .header h1 {
            font-size: 24px;
        }
        
        .logout-btn {
            background: rgba(255,255,255,0.2);
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            text-align: center;
        }
        
        .stat-number {
            font-size: 36px;
            font-weight: bold;
            color: #f59e0b;
            margin-bottom: 10px;
        }
        
        .stat-label {
            color: #6b7280;
            font-size: 14px;
        }
        
        .section {
            background: white;
            margin-bottom: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .section-header {
            background: #f3f4f6;
            padding: 15px 20px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .section-title {
            font-size: 18px;
            font-weight: 600;
            color: #1f2937;
        }
        
        .table {
            width: 100%;
            border-collapse: collapse;
        }
        
        .table th, .table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .table th {
            background: #f9fafb;
            font-weight: 600;
            color: #374151;
        }
        
        .table tr:hover {
            background: #f9fafb;
        }
        
        .badge {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 500;
        }
        
        .badge-success {
            background: #d1fae5;
            color: #065f46;
        }
        
        .badge-warning {
            background: #fef3c7;
            color: #92400e;
        }
        
        .badge-info {
            background: #dbeafe;
            color: #1e40af;
        }
        
        .text-sm {
            font-size: 14px;
        }
        
        .text-gray {
            color: #6b7280;
        }
        
        .error {
            background: #fef2f2;
            color: #dc2626;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
            border: 1px solid #fecaca;
        }
        
        @media (max-width: 768px) {
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .table {
                font-size: 14px;
            }
            
            .table th, .table td {
                padding: 8px 10px;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🕌 AL IMDAD TRAVELS - Admin Panel</h1>
        <a href="?logout=1" class="logout-btn">Logout</a>
    </div>
    
    <div class="container">
        <?php if (isset($error)): ?>
            <div class="error"><?php echo htmlspecialchars($error); ?></div>
        <?php endif; ?>
        
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number"><?php echo $contactCount ?? 0; ?></div>
                <div class="stat-label">Contact Form Submissions</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-number"><?php echo $bookingCount ?? 0; ?></div>
                <div class="stat-label">Booking Requests</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-number"><?php echo $subscriberCount ?? 0; ?></div>
                <div class="stat-label">Newsletter Subscribers</div>
            </div>
        </div>
        
        <div class="section">
            <div class="section-header">
                <h2 class="section-title">Recent Contact Form Submissions</h2>
            </div>
            <div style="overflow-x: auto;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Service</th>
                            <th>Message</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (isset($recentContacts) && !empty($recentContacts)): ?>
                            <?php foreach ($recentContacts as $contact): ?>
                                <tr>
                                    <td class="text-sm text-gray">
                                        <?php echo date('M j, Y g:i A', strtotime($contact['created_at'])); ?>
                                    </td>
                                    <td><?php echo htmlspecialchars($contact['name']); ?></td>
                                    <td><?php echo htmlspecialchars($contact['email']); ?></td>
                                    <td><?php echo htmlspecialchars($contact['phone']); ?></td>
                                    <td>
                                        <?php if ($contact['service']): ?>
                                            <span class="badge badge-info"><?php echo htmlspecialchars($contact['service']); ?></span>
                                        <?php else: ?>
                                            <span class="text-gray">-</span>
                                        <?php endif; ?>
                                    </td>
                                    <td class="text-sm">
                                        <?php echo htmlspecialchars(substr($contact['message'], 0, 50)) . (strlen($contact['message']) > 50 ? '...' : ''); ?>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <tr>
                                <td colspan="6" style="text-align: center; color: #6b7280;">No contact submissions yet</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
        
        <div class="section">
            <div class="section-header">
                <h2 class="section-title">Recent Booking Requests</h2>
            </div>
            <div style="overflow-x: auto;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Booking ID</th>
                            <th>Customer</th>
                            <th>Package</th>
                            <th>Travel Date</th>
                            <th>Passengers</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (isset($recentBookings) && !empty($recentBookings)): ?>
                            <?php foreach ($recentBookings as $booking): ?>
                                <tr>
                                    <td class="text-sm text-gray">
                                        <?php echo date('M j, Y g:i A', strtotime($booking['created_at'])); ?>
                                    </td>
                                    <td>
                                        <span class="badge badge-info"><?php echo htmlspecialchars($booking['booking_id']); ?></span>
                                    </td>
                                    <td>
                                        <div><?php echo htmlspecialchars($booking['customer_name']); ?></div>
                                        <div class="text-sm text-gray"><?php echo htmlspecialchars($booking['customer_email']); ?></div>
                                    </td>
                                    <td>
                                        <div><?php echo htmlspecialchars($booking['package_name']); ?></div>
                                        <div class="text-sm text-gray"><?php echo htmlspecialchars($booking['package_type']); ?></div>
                                    </td>
                                    <td class="text-sm">
                                        <?php echo date('M j, Y', strtotime($booking['travel_date'])); ?>
                                    </td>
                                    <td class="text-sm">
                                        <?php echo $booking['total_passengers']; ?> (<?php echo $booking['adults']; ?>A, <?php echo $booking['children']; ?>C, <?php echo $booking['infants']; ?>I)
                                    </td>
                                    <td>
                                        <?php
                                        $statusClass = match($booking['status']) {
                                            'confirmed' => 'badge-success',
                                            'pending' => 'badge-warning',
                                            'cancelled' => 'badge-info',
                                            default => 'badge-info'
                                        };
                                        ?>
                                        <span class="badge <?php echo $statusClass; ?>">
                                            <?php echo ucfirst($booking['status']); ?>
                                        </span>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <tr>
                                <td colspan="7" style="text-align: center; color: #6b7280;">No booking requests yet</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</body>
</html>
