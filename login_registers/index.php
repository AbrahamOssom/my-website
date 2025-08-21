<?php

session_start();//enables acess to $_session. u need this to carry user data like login errors from a page to the other
//array errors. to hold login and register errors

$errors = [
    'login' => $_SESSION['login_error'] ?? '',//??''this handles if variable exists. but if no variable exist, the error message will be empty
    'register' => $_SESSION['register_error'] ?? ''
];
$activeForm = $_SESSION['active_form'] ?? 'login';//stores which form should be visible when page loads

session_unset();//empty all session variables.after capturing values needed we empty so they dont persist forever
//show error message if available

function showError($error) {
    return !empty($error) ? "<p class='error-message'>$error</p>" : '';
}
//checks which form should be visible
function isActiveForm($formName, $activeForm) {
    return $formName === $activeForm ? 'active':''; 
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="login.css">
</head>
<body>
    <div class="container">
        <div class="form-box <?= isActiveForm('login', $activeForm); ?>" id="login-form">
            <form action="login_register.php" method="post">
                <h2>Login</h2>
                <?= showError($errors['login']); ?>
                <input type="email" name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit" name="login">Login</button>
                <p>Dont Have An Account?<a href="#" onclick="showform('register-form')">Register</a></p>
            </form>
        </div>
        <div class="form-box <?= isActiveForm('register', $activeForm); ?>" id="register-form">
            <form action="login_register.php" method="post">
                <h2>Register</h2>
                <?= showError($errors['register']); ?>

                <input type="name" name="name" placeholder="Name" required>
                <input type="email" name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <input type="text" name="contact" placeholder="Contact" required>
                <input type="text" name="id_card" placeholder="ID Card Number" required>

                <button type="submit" name="register">Register</button>
                <p>Already Have An Account?<a href="#"onclick="showform('login-form')">Login</a></p>
            </form>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>