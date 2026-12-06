
<?php
require_once "db.php";

$message = "";
$messageType = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $fullName = trim($_POST["full_name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $password = $_POST["password"] ?? "";
    $confirmPassword = $_POST["confirm_password"] ?? "";

    if ($fullName === "" || $email === "" ||
        $password === "" || $confirmPassword === "") {

        $message = "Please fill in all fields.";
        $messageType = "error";

    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

        $message = "Please enter a valid email address.";
        $messageType = "error";

    } elseif (strlen($password) < 8) {

        $message = "Password must contain at least 8 characters.";
        $messageType = "error";

    } elseif ($password !== $confirmPassword) {

        $message = "Passwords do not match.";
        $messageType = "error";

    } else {

        $passwordHash = password_hash(
            $password,
            PASSWORD_DEFAULT
        );

        $sql = "INSERT INTO users
                (full_name, email, password_hash)
                VALUES (?, ?, ?)";

        $stmt = $conn->prepare($sql);

        $stmt->bind_param(
            "sss",
            $fullName,
            $email,
            $passwordHash
        );

        try {

            $stmt->execute();

            $message = "Registration successful!";
            $messageType = "success";

        } catch (mysqli_sql_exception $e) {

            if ($e->getCode() == 1062) {
                $message = "This email is already registered.";
            } else {
                $message = "Registration failed. Please try again.";
            }

            $messageType = "error";
        }

        $stmt->close();
    }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Register | ANCIENT OF THE DAYS</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 20px;
    font-family: Arial, sans-serif;
    background: #071b35;
    color: white;
}

.container {
    max-width: 420px;
    margin: 40px auto;
    padding: 25px;
    background: #102b45;
    border-radius: 12px;
}

h1 {
    text-align: center;
    color: #FFD700;
}

p {
    text-align: center;
}

input {
    width: 100%;
    padding: 13px;
    margin: 9px 0;
    border: none;
    border-radius: 6px;
}

button {
    width: 100%;
    padding: 14px;
    margin-top: 12px;
    background: #008000;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
}

.success {
    color: #7CFC00;
    text-align: center;
}

.error {
    color: #ff7777;
    text-align: center;
}
</style>

</head>

<body>

<div class="container">

<h1>ANCIENT OF THE DAYS</h1>

<p>RASTAFARI REASON SESSION</p>

<h2>Create Your Account</h2>

<?php if ($message !== ""): ?>
<p class="<?php echo htmlspecialchars($messageType); ?>">
    <?php echo htmlspecialchars($message); ?>
</p>
<?php endif; ?>

<form method="POST" action="">

<input
    type="text"
    name="full_name"
    placeholder="Full Name"
    required
>

<input
    type="email"
    name="email"
    placeholder="Email Address"
    required
>

<input
    type="password"
    name="password"
    placeholder="Password (at least 8 characters)"
    required
>

<input
    type="password"
    name="confirm_password"
    placeholder="Confirm Password"
    required
>

<button type="submit">
    REGISTER
</button>

</form>

</div>

</body>
</html>
