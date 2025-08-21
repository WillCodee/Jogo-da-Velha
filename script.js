const cellElements = document.querySelectorAll('[data-cell]')
const board = document.querySelector('[data-board]')
const winningMessageTextElement = document.querySelector("[data-winning-message-text]")
const winningMessage = document.querySelector("[data-winning-message]")
const restatButton = document.querySelector('[data-restat-button]')

let isCircleTurn;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

const startGame = () =>{
    isCircleTurn = false;

    for( const cell of cellElements){
        cell.classList.remove('circle')
        cell.classList.remove('x')
        cell.removeEventListener('click',handleClick)
    cell.addEventListener("click",handleClick, {once: true})
    //Só irá acontecer uma vez
    }
    

    setBoardHoverClass()
    board.classList.add('x')
    winningMessage.classList.remove('show-winning-message')
}

const endGame = (isDraw) =>{
    if(isDraw){
        winningMessageTextElement.innerText = 'Empate!'
    }else{
        winningMessageTextElement.innerText = isCircleTurn? '⭕ Venceu' : '✖️ Venceu'
    }

    winningMessage.classList.add('show-winning-message')
}

const checkForWin = (currentplayer) => {
    return winningCombinations.some(combinatioon => {
        // Vai verificar se alguma combinação está preenchida
        return combinatioon.every(index => {
            //Vai verificar se contem o simbolo
            return cellElements[index].classList.contains(currentplayer)
        })
    })
}

const chekforDraw = () =>{
    return [... cellElements].every(cell =>{
        return cell.classList.contains('x') || cell.classList.contains('circle')
    })
}

const placeMarks = (cell, classToAdd) =>{
    cell.classList.add(classToAdd)
}

const setBoardHoverClass = () =>{
        board.classList.remove('circle')
    board.classList.remove('x')

    if(isCircleTurn){
        board.classList.add('circle')
    }else{
        board.classList.add('x')
    }
}

const swapTurns = () =>{
    isCircleTurn = !isCircleTurn
    setBoardHoverClass()

}

const handleClick = (e) =>{

    //Colocar (x ou Circle)
    const cell = e.target;
    const classToAdd = isCircleTurn ? 'circle' : 'x' //É a vez do Circle? Aadiciona a classe circle ou x

    placeMarks(cell, classToAdd)

    //Verificar por Vitória

    const isWin = checkForWin(classToAdd)
    const isDraw = chekforDraw()

    if(isWin){
        endGame(false)
    }else if (isDraw){
        //Verificar por Empate
        endGame(true)
    }else{
        //Mudar simbolo
        swapTurns()
    }


}

startGame()
restatButton.addEventListener('click',startGame)
