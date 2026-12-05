<?php
session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/config.php';
$admin_email = ADMIN_EMAIL;
$admin_password = ADMIN_PASSWORD;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, true);

$email = $input['email'] ?? '';
$password = $input['password'] ?? '';

if ($email === $admin_email && $password === $admin_password) {
    $_SESSION['admin_logged_in'] = true;
    echo json_encode(['success' => true, 'message' => 'Login successful']);
} else {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Invalid email or password']);
}
?>
