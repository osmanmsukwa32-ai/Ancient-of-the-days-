
<?php

$host = "127.0.0.1";
$username = "root";
$password = "";
$database = "ancient_of_the_days";

$conn = new mysqli(
    $host,
    $username,
    $password,
    $database
);

if ($conn->connect_error) {
    die("Database connection failed.");
}

$conn->set_charset("utf8mb4");

?>

