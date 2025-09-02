import React from 'react'
import { useState } from 'react'

const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null],]

export default function GameBoard({ onSelectSquare, board }) {
   

    /*const [gameBoard, setGameBoard] = useState(initialGameBoard)
    
    function handleSelectSquare(rowIndex, columnIndex){
    setGameBoard((prevGameBoard)=> {
        const updatedGameBoard =[...prevGameBoard]
        updatedGameBoard[rowIndex][columnIndex] = activePlayerSymbol
        return updatedGameBoard
    } )
    onSelectSquare()
    
    } */

    return (
        <ol id='game-board'>
            {board.map((row, rowIndex) =>
                <li key={rowIndex}>

                    <ol>
                        {row.map((playerSymbol, columnIndex) =>
                            <li key={columnIndex}>
                                <button onClick={() => onSelectSquare(rowIndex, columnIndex)} disabled={!!playerSymbol}>{playerSymbol}</button>
                            </li>
                        )}
                    </ol>
                </li>)}
        </ol>
    )
}
