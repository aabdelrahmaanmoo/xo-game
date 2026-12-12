const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
