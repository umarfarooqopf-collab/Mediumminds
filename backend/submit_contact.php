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

$name_input = trim($_POST['name'] ?? '');
$email_input = trim($_POST['email'] ?? '');
$message_input = trim($_POST['message'] ?? '');

if ($name_input === '' || $email_input === '' || $message_input === '') {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'All fields are required.']);
    $conn->close();
    exit;
}

if (!filter_var($email_input, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid email format.']);
    $conn->close();
    exit;
}

$stmt = $conn->prepare('INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)');
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error.']);
    $conn->close();
    exit;
}

$stmt->bind_param('sss', $name_input, $email_input, $message_input);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success', 'message' => 'Message sent successfully!']);
} else {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Error saving message.']);
}

$stmt->close();
$conn->close();
