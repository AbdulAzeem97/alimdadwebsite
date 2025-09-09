<?php
/**
 * AL IMDAD TRAVELS - Database Configuration
 * Backend for Hostinger hPanel
 * 
 * This file contains database configuration settings
 */

// Database configuration for Hostinger
define('DB_HOST', 'localhost');
define('DB_NAME', 'alimdad_travels');  // Replace with your database name
define('DB_USER', 'alimdad_user');     // Replace with your database username
define('DB_PASS', 'your_password');    // Replace with your database password
define('DB_CHARSET', 'utf8mb4');

// PDO Database connection class
class Database {
    private static $instance = null;
    private $connection;
    
    private function __construct() {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ];
            
            $this->connection = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection failed");
        }
    }
    
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    public function getConnection() {
        return $this->connection;
    }
    
    // Prevent cloning
    private function __clone() {}
    
    // Prevent unserialization
    public function __wakeup() {
        throw new Exception("Cannot unserialize singleton");
    }
}

// Helper function to get database connection
function getDB() {
    return Database::getInstance()->getConnection();
}

// Database table creation SQL (for future use)
$tables = [
    'contacts' => "
        CREATE TABLE IF NOT EXISTS contacts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL,
            phone VARCHAR(20) NOT NULL,
            service VARCHAR(50),
            preferred_contact VARCHAR(20),
            message TEXT NOT NULL,
            ip_address VARCHAR(45),
            user_agent TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_email (email),
            INDEX idx_created_at (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ",
    
    'bookings' => "
        CREATE TABLE IF NOT EXISTS bookings (
            id INT AUTO_INCREMENT PRIMARY KEY,
            booking_id VARCHAR(20) UNIQUE NOT NULL,
            package_type VARCHAR(50) NOT NULL,
            package_name VARCHAR(100) NOT NULL,
            package_price DECIMAL(10,2),
            travel_date DATE NOT NULL,
            adults INT NOT NULL DEFAULT 1,
            children INT NOT NULL DEFAULT 0,
            infants INT NOT NULL DEFAULT 0,
            total_passengers INT NOT NULL,
            estimated_cost DECIMAL(12,2),
            customer_name VARCHAR(100) NOT NULL,
            customer_email VARCHAR(255) NOT NULL,
            customer_phone VARCHAR(20) NOT NULL,
            passport_number VARCHAR(50) NOT NULL,
            passport_expiry DATE NOT NULL,
            special_requirements TEXT,
            status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
            ip_address VARCHAR(45),
            user_agent TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_booking_id (booking_id),
            INDEX idx_customer_email (customer_email),
            INDEX idx_status (status),
            INDEX idx_created_at (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ",
    
    'newsletter_subscribers' => "
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            name VARCHAR(100),
            subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status ENUM('active', 'unsubscribed') DEFAULT 'active',
            INDEX idx_email (email),
            INDEX idx_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ",
    
    'visa_applications' => "
        CREATE TABLE IF NOT EXISTS visa_applications (
            id INT AUTO_INCREMENT PRIMARY KEY,
            application_id VARCHAR(20) UNIQUE NOT NULL,
            visa_type VARCHAR(50) NOT NULL,
            country VARCHAR(50) NOT NULL,
            purpose VARCHAR(100) NOT NULL,
            travel_date DATE NOT NULL,
            return_date DATE NOT NULL,
            applicant_name VARCHAR(100) NOT NULL,
            applicant_email VARCHAR(255) NOT NULL,
            applicant_phone VARCHAR(20) NOT NULL,
            passport_number VARCHAR(50) NOT NULL,
            passport_expiry DATE NOT NULL,
            additional_documents TEXT,
            status ENUM('pending', 'processing', 'approved', 'rejected') DEFAULT 'pending',
            ip_address VARCHAR(45),
            user_agent TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_application_id (application_id),
            INDEX idx_applicant_email (applicant_email),
            INDEX idx_status (status),
            INDEX idx_created_at (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    "
];

// Function to create tables (run once during setup)
function createTables() {
    try {
        $db = getDB();
        
        foreach ($GLOBALS['tables'] as $tableName => $sql) {
            $db->exec($sql);
            error_log("Table '$tableName' created successfully");
        }
        
        return true;
    } catch (Exception $e) {
        error_log("Error creating tables: " . $e->getMessage());
        return false;
    }
}

// Function to check if database is connected
function isDatabaseConnected() {
    try {
        $db = getDB();
        $db->query('SELECT 1');
        return true;
    } catch (Exception $e) {
        return false;
    }
}

// Function to log database errors
function logDatabaseError($error, $context = '') {
    $logMessage = date('Y-m-d H:i:s') . " - Database Error: " . $error;
    if ($context) {
        $logMessage .= " - Context: " . $context;
    }
    error_log($logMessage);
}

// Database backup function (for admin use)
function backupDatabase() {
    try {
        $backupDir = __DIR__ . '/../backups/';
        if (!is_dir($backupDir)) {
            mkdir($backupDir, 0755, true);
        }
        
        $backupFile = $backupDir . 'backup_' . date('Y-m-d_H-i-s') . '.sql';
        
        // Using mysqldump command (if available)
        $command = sprintf(
            'mysqldump -h %s -u %s -p%s %s > %s',
            DB_HOST,
            DB_USER,
            DB_PASS,
            DB_NAME,
            $backupFile
        );
        
        exec($command, $output, $returnCode);
        
        if ($returnCode === 0) {
            return $backupFile;
        } else {
            throw new Exception("Backup failed with return code: $returnCode");
        }
    } catch (Exception $e) {
        logDatabaseError($e->getMessage(), 'backup');
        return false;
    }
}

// Database optimization function
function optimizeDatabase() {
    try {
        $db = getDB();
        $tables = ['contacts', 'bookings', 'newsletter_subscribers', 'visa_applications'];
        
        foreach ($tables as $table) {
            $db->exec("OPTIMIZE TABLE $table");
        }
        
        return true;
    } catch (Exception $e) {
        logDatabaseError($e->getMessage(), 'optimize');
        return false;
    }
}

// Clean old records function
function cleanOldRecords($days = 365) {
    try {
        $db = getDB();
        $date = date('Y-m-d H:i:s', strtotime("-$days days"));
        
        // Clean old contact submissions (keep for 1 year)
        $db->exec("DELETE FROM contacts WHERE created_at < '$date'");
        
        // Clean old pending bookings (keep for 6 months)
        $bookingDate = date('Y-m-d H:i:s', strtotime('-6 months'));
        $db->exec("DELETE FROM bookings WHERE status = 'pending' AND created_at < '$bookingDate'");
        
        return true;
    } catch (Exception $e) {
        logDatabaseError($e->getMessage(), 'cleanup');
        return false;
    }
}

// Initialize database connection
try {
    $db = getDB();
    // Test connection
    $db->query('SELECT 1');
} catch (Exception $e) {
    // Log error but don't stop execution
    error_log("Database initialization failed: " . $e->getMessage());
}
?>
