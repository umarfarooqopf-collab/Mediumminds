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
$city = trim($_POST['city'] ?? '');
$position = trim($_POST['position'] ?? '');
$education = trim($_POST['education'] ?? '');
$experience = trim($_POST['experience'] ?? '');
$skills = trim($_POST['skills'] ?? '');
$message = trim($_POST['message'] ?? '');

if (
    $full_name === '' || $email === '' || $phone === '' || $city === '' || $position === ''
    || $education === '' || $experience === '' || $skills === ''
) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Please fill in all required fields.']);
    $conn->close();
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid email format.']);
    $conn->close();
    exit;
}

$resume_path = '';
if (!isset($_FILES['resume']) || $_FILES['resume']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Resume upload is required.']);
    $conn->close();
    exit;
}

$allowed_exts = ['pdf', 'doc', 'docx'];
$file_name = $_FILES['resume']['name'];
$file_size = (int) $_FILES['resume']['size'];
$file_tmp = $_FILES['resume']['tmp_name'];

$ext = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));
if (!in_array($ext, $allowed_exts, true)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Only PDF, DOC, and DOCX files are allowed.']);
    $conn->close();
    exit;
}

if ($file_size > 5 * 1024 * 1024) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'File size must be under 5MB.']);
    $conn->close();
    exit;
}

$upload_dir = dirname(__DIR__) . '/uploads/resumes/';
if (!is_dir($upload_dir) && !mkdir($upload_dir, 0755, true)) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Could not create upload directory.']);
    $conn->close();
    exit;
}

$new_filename = uniqid('', true) . '_' . preg_replace('/[^A-Za-z0-9.\-]/', '_', basename($file_name));
$destination_fs = $upload_dir . $new_filename;

if (!move_uploaded_file($file_tmp, $destination_fs)) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Failed to upload resume.']);
    $conn->close();
    exit;
}

$resume_path = 'uploads/resumes/' . $new_filename;

$stmt = $conn->prepare(
    'INSERT INTO career_applications (full_name, email, phone, city, position, education, experience, skills, message, resume_path)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
);
if (!$stmt) {
    @unlink($destination_fs);
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error.']);
    $conn->close();
    exit;
}

$stmt->bind_param('ssssssssss', $full_name, $email, $phone, $city, $position, $education, $experience, $skills, $message, $resume_path);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success', 'message' => 'Application submitted successfully!']);
} else {
    @unlink($destination_fs);
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Error saving to database.']);
}

$stmt->close();
$conn->close();
