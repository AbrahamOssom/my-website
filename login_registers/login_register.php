<?php

session_start();//enables the use of $_session to store data across multiple pages(errors/user infor)
require_once 'config.php';//imports database connection settings

//for registration form
//checks if register button was clicked.
if (isset($_POST['register'])) {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $contact = $_POST['contact'];
    $id_card = $_POST['id_card'];

    //checks /querres the database to see if the email  already exist
    $checkEmail = $conn->query("SELECT email FROM users WHERE email ='$email'");
   //if there is a match sets an error message
    if ($checkEmail->num_rows > 0) {
        $_SESSION['register_error'] = 'Email is already registered!';
        $_SESSION['active_form'] ='register';

        //but if there is no match it means its new so
    } else {
        $conn->query("INSERT INTO users (name, email, password,contact,id_card) VALUES ('$name', '$email', '$password', '$contact', '$id_card')");
    }
//redirects to the form page with a refresh
    header("Location: index.php");
    exit();
}
//if login button is clicked
if (isset($_POST['login'])) {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $result = $conn->query("SELECT * FROM users WHERE email = '$email'");
    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user['password'])) {
            $_SESSION['name'] = $user['name'];
            $_SESSION['email'] = $user['email'];

        header("Location: /delievpharmhub/home/index.html");
        exit();
        }
    }
    $_SESSION['login_error'] = 'Incorrect email or password';
    $_SESSION['active_form'] = 'login';
    header("Location: index.php");
    exit();  
}
?>