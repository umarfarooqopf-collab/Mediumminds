<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

require_once __DIR__ . '/config.php';
$host = DB_HOST;
$user = DB_USER;
$pass = DB_PASS;
$name = DB_NAME;

mysqli_report(MYSQLI_REPORT_OFF);
$conn = new mysqli($host, $user, $pass, $name);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}

$allowed_tables = [
    'applications' => 'applications',
    'career_applications' => 'career_applications',
    'contacts' => 'contacts'
];

$want_counts = $_GET['counts'] ?? 'false';

if ($want_counts === 'true') {
    $counts = [];
    foreach ($allowed_tables as $key => $tableName) {
        $result = $conn->query("SELECT COUNT(*) as count FROM `$tableName`");
        if ($result && $row = $result->fetch_assoc()) {
            $counts[$key] = (int)$row['count'];
        } else {
            $counts[$key] = 0;
        }
    }
    echo json_encode(['success' => true, 'counts' => $counts]);
    $conn->close();
    exit;
}

$table = $_GET['table'] ?? '';
if (empty($table) || !isset($allowed_tables[$table])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid table parameter']);
    $conn->close();
    exit;
}

$tableName = $allowed_tables[$table];
$result = $conn->query("SELECT * FROM `$tableName` ORDER BY id DESC LIMIT 500");

$data = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode(['success' => true, 'data' => $data]);
$conn->close();
?>
