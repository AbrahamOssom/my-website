<?php

//declare variables. in php we use$ todeclarea variable
$host = "localhost";
$user = "root";
$password = "";//this part empty. by default xamp will run it cos its a local proj
$database="users_db";
$port = 3307;

//creating a new instance of a class
$conn = new mysqli($host, $user, $password, $database, $port);

//check a connection error
if ($conn->connect_error) { //if there is a connection error, the die sends a connection error message
    die("Connection failed: ". $conn->connect_error);
}

?>