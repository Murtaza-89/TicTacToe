let createGame = (function() {
    let board = [
    ["" , "" , ""],
    ["" , "" , ""],
    ["" , "" , ""]
    ]

    let currentPlayer = "X"


    const getBoard = () => board.map(row => [...row]);
       

    const setBoard = function(r, c, value) {
        board[r][c] = value
    }

    const resetBoard = function() {
        for(let i=0; i < 3; i++) {
            for(let j=0; j < 3; j++) {
                board[i][j] = ""
            }
        }
        currentPlayer = "X"
    }
    
    return{getBoard, setBoard, currentPlayer, resetBoard}

})();


let isCellEmpty = function (r, c) {
    let board = createGame.getBoard()
    if(board[r][c] != "") {
        return false
    }
    else 
        return true
};

function placeMove(player, r, c) {
    if(isCellEmpty(r, c)) {
        createGame.setBoard(r, c, player)

    }

}


function switchPlayer() {

    createGame.currentPlayer = createGame.currentPlayer === "X"? "O": "X"
}

let result = document.getElementById("result")

function checkWin() {
    const winningCombos = [
    [[0,0],[0,1],[0,2]],
    [[1,0],[1,1],[1,2]],
    [[2,0],[2,1],[2,2]],
    [[0,0],[1,0],[2,0]],
    [[0,1],[1,1],[2,1]],
    [[0,2],[1,2],[2,2]],
    [[0,0],[1,1],[2,2]],
    [[0,2],[1,1],[2,0]]
    ];

    let board = createGame.getBoard()
    
    
    for(let combos of winningCombos) {
        let [[r1, c1], [r2, c2], [r3, c3]] = combos;
        let mark1 = board[r1][c1]
        let mark2 = board[r2][c2]
        let mark3 = board[r3][c3]
        if(
            mark1 != "" &&
            mark1 == mark2 &&
            mark1 == mark3
        ) {
            result.textContent = `${mark1} Won`
            return true
        }

    }
    
    return false

    
}

function checkTie() {
    let board = createGame.getBoard()

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] === "") {
                return false
            }
        }
    }

    result.textContent = "Tie"
    return true
}


let cells = document.querySelectorAll(".cell")

cells.forEach(btn => {
    btn.addEventListener("click", (event)=> {
        let cellClicked = event.target

        let cellRow = cellClicked.getAttribute("cell-r")

        let cellColoumn = cellClicked.getAttribute("cell-c")

        if(checkWin() || checkTie()) {
            return
        }
        else if (!isCellEmpty(cellRow, cellColoumn)) {
            return
        }
        else {
            btn.textContent = createGame.currentPlayer
            placeMove(createGame.currentPlayer, cellRow, cellColoumn)
            switchPlayer()
            if(checkWin()) {
                return
            }
            checkTie()
        }
        




        
        
    })
})

let resetBtn = document.getElementById("reset-btn")

resetBtn.addEventListener("click", ()=> {
    cells.forEach(cell => {
        cell.textContent = ""
    })
    result.textContent = ""
    createGame.resetBoard()
})


