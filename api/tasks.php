<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

$file = '../tasks.json';

function send($data) {
    echo json_encode($data);
    exit;
}

// Load tasks
if (!file_exists($file)) {
    file_put_contents($file, json_encode([]));
}

$tasks = json_decode(file_get_contents($file), true);

// GET: Fetch all tasks
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    send($tasks);
}

// POST: Add, update, or delete
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    if (isset($input['action'])) {
        if ($input['action'] === 'add' && !empty($input['text'])) {
            $newTask = [
                'id' => time(),
                'text' => htmlspecialchars($input['text']),
                'completed' => false
            ];
            $tasks[] = $newTask;
        }

        if ($input['action'] === 'toggle' && isset($input['id'])) {
            foreach ($tasks as &$task) {
                if ($task['id'] == $input['id']) {
                    $task['completed'] = !$task['completed'];
                    break;
                }
            }
        }

        if ($input['action'] === 'delete' && isset($input['id'])) {
            $tasks = array_filter($tasks, fn($t) => $t['id'] != $input['id']);
            $tasks = array_values($tasks); // reindex
        }
    }

    file_put_contents($file, json_encode($tasks));
    send($tasks);
}

send(['error' => 'Invalid request']);
?>