<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

include 'config.php';

$action = $_GET['action'] ?? '';

if ($action === 'list') {
    $stmt = $pdo->query("SELECT * FROM lost_items WHERE claimed = 0 ORDER BY created_at DESC");
    $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($items);
} elseif ($action === 'report' && $_POST) {
    $name = $_POST['name'];
    $description = $_POST['description'];
    $location = $_POST['location'];
    $date_lost = $_POST['date_lost'];
    $photo_data = $_POST['photo_data'] ?? null;
    $claim_code = $_POST['claim_code'];

    $stmt = $pdo->prepare("INSERT INTO lost_items (name, description, location, date_lost, photo_data, claim_code) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $description, $location, $date_lost, $photo_data, $claim_code]);

    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
} elseif ($action === 'claim' && $_POST) {
    $id = $_POST['id'];
    $claim_code = $_POST['claim_code'];

    $stmt = $pdo->prepare("SELECT claim_code FROM lost_items WHERE id = ? AND claimed = 0");
    $stmt->execute([$id]);
    $item = $stmt->fetch();

    if ($item && $item['claim_code'] === $claim_code) {
        $stmt = $pdo->prepare("UPDATE lost_items SET claimed = 1 WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Invalid ID or code']);
    }
} else {
    echo json_encode(['error' => 'Invalid action']);
}
?>