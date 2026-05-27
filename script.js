  let boxes = document.querySelectorAll(".box");
        let currentPlayer = true; // true = X, false = O
        let newgamebtn = document.querySelector(".play-again");
        let msg = document.getElementById("msg");
        let msg_container = document.getElementById("msg-container");
        let resetbtn = document.querySelector(".reset");
        let turnText = document.getElementById("turn-text");

        const winPatterns = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ];

        function updateTurnIndicator() {
            turnText.textContent = `Player ${currentPlayer ? "X" : "O"}'s turn`;
        }

        function checkDraw() {
            let draw = [...boxes].every(box => box.textContent !== "");
            if (draw) {
                msg.textContent = "It's a draw!";
                msg_container.classList.add("visible");
                turnText.textContent = "";
                stopbox();
            }
        }

        function stopbox() {
            boxes.forEach(box => box.disabled = true);
        }

        function reset() {
            boxes.forEach(box => {
                box.textContent = "";
                box.disabled = false;
                box.classList.remove("x-mark", "o-mark");
            });
            currentPlayer = true;
            msg_container.classList.remove("visible");
            updateTurnIndicator();
        }

        function newgame() { reset(); }

        function checkWinner() {
            let winnerFound = false;
            for (let pattern of winPatterns) {
                let [a, b, c] = pattern;
                let val1 = boxes[a].textContent;
                let val2 = boxes[b].textContent;
                let val3 = boxes[c].textContent;
                if (val1 !== "" && val1 === val2 && val2 === val3) {
                    winnerFound = true;
                    msg.textContent = `Player ${val1} wins! 🎉`;
                    msg_container.classList.add("visible");
                    turnText.textContent = "";
                    stopbox();
                    break;
                }
            }
            if (!winnerFound) checkDraw();
        }

        boxes.forEach(box => {
            box.addEventListener("click", function () {
                if (currentPlayer) {
                    box.textContent = "X";
                    box.classList.add("x-mark");
                    currentPlayer = false;
                } else {
                    box.textContent = "O";
                    box.classList.add("o-mark");
                    currentPlayer = true;
                }
                box.disabled = true;
                checkWinner();
                if (!msg_container.classList.contains("visible")) {
                    updateTurnIndicator();
                }
            });
        });

        resetbtn.addEventListener("click", reset);
        newgamebtn.addEventListener("click", newgame);

        updateTurnIndicator();