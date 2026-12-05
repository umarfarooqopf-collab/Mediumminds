<?php
header('Content-Type: application/json');

require_once __DIR__ . '/config.php';
$host = DB_HOST;
$user = DB_USER;
$pass = DB_PASS;
$name = DB_NAME;

$conn = new mysqli($host, $user, $pass, $name);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database connection failed.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    $conn->close();
    exit;
}

$full_name = trim($_POST['full_name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$type = trim($_POST['type'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($full_name === '' || $email === '' || $phone === '' || $type === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'All fields are required.']);
    $conn->close();
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid email format.']);
    $conn->close();
    exit;
}

$valid_types = ['Collaboration', 'MOU', 'Job'];
if (!in_array($type, $valid_types, true)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid application type selected.']);
    $conn->close();
    exit;
}

$stmt = $conn->prepare('INSERT INTO applications (full_name, email, phone, type, message) VALUES (?, ?, ?, ?, ?)');
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error.']);
    $conn->close();
    exit;
}

$stmt->bind_param('sssss', $full_name, $email, $phone, $type, $message);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success', 'message' => 'Application submitted successfully!']);
} else {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Error saving application.']);
}

$stmt->close();
$conn->close();
