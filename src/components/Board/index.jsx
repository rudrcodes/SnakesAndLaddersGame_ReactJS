import React, { useEffect, useState } from "react";
import style from "./index.module.css";
const Board = () => {
  // Generate unique colors for snakes and ladders
  const snakeColors = [
    "#e74c3c", // red
    "#8e44ad", // purple
    "#16a085", // teal
    "#f39c12", // orange
    "#2c3e50", // dark blue
    "#d35400", // pumpkin
    "#34495e", // wet asphalt
    "#c0392b", // dark red
    "#27ae60", // green
    "#2980b9", // blue
  ];

  const ladderColors = [
    "#1abc9c", // turquoise
    "#2ecc71", // emerald
    "#3498db", // peter river
    "#9b59b6", // amethyst
    "#e67e22", // carrot
    "#e84393", // pink
    "#fdcb6e", // yellow
    "#00b894", // greenish
    "#6c5ce7", // purple
  ];

  // Helper function to get board row and col from position (1-100)
  // Board is 10x10, 0-indexed, with 1 at bottom-left (board[0][0]), 100 at top-left (board[9][0])
  function getBoardRowCol(pos) {
    const row = Math.floor((pos - 1) / 10);
    const col = row % 2 === 0 ? (pos - 1) % 10 : 9 - ((pos - 1) % 10);
    return { row, col };
  }

  const snakes = [
    {
      start: 16,
      end: 6,
      color: snakeColors[0],
      startPos: getBoardRowCol(16), // {row:1, col:5}
      endPos: getBoardRowCol(6), // {row:0, col:5}
    },
    {
      start: 47,
      end: 26,
      color: snakeColors[1],
      startPos: getBoardRowCol(47),
      endPos: getBoardRowCol(26),
    },
    {
      start: 49,
      end: 11,
      color: snakeColors[2],
      startPos: getBoardRowCol(49),
      endPos: getBoardRowCol(11),
    },
    {
      start: 56,
      end: 53,
      color: snakeColors[3],
      startPos: getBoardRowCol(56),
      endPos: getBoardRowCol(53),
    },
    {
      start: 62,
      end: 19,
      color: snakeColors[4],
      startPos: getBoardRowCol(62),
      endPos: getBoardRowCol(19),
    },
    {
      start: 64,
      end: 60,
      color: snakeColors[5],
      startPos: getBoardRowCol(64),
      endPos: getBoardRowCol(60),
    },
    {
      start: 87,
      end: 24,
      color: snakeColors[6],
      startPos: getBoardRowCol(87),
      endPos: getBoardRowCol(24),
    },
    {
      start: 93,
      end: 73,
      color: snakeColors[7],
      startPos: getBoardRowCol(93),
      endPos: getBoardRowCol(73),
    },
    {
      start: 95,
      end: 75,
      color: snakeColors[8],
      startPos: getBoardRowCol(95),
      endPos: getBoardRowCol(75),
    },
    {
      start: 98,
      end: 78,
      color: snakeColors[9],
      startPos: getBoardRowCol(98),
      endPos: getBoardRowCol(78),
    },
  ];

  const ladders = [
    {
      start: 2,
      end: 38,
      color: ladderColors[0],
      startPos: getBoardRowCol(2),
      endPos: getBoardRowCol(38),
    },
    {
      start: 4,
      end: 14,
      color: ladderColors[1],
      startPos: getBoardRowCol(4),
      endPos: getBoardRowCol(14),
    },
    {
      start: 9,
      end: 31,
      color: ladderColors[2],
      startPos: getBoardRowCol(9),
      endPos: getBoardRowCol(31),
    },
    {
      start: 21,
      end: 42,
      color: ladderColors[3],
      startPos: getBoardRowCol(21),
      endPos: getBoardRowCol(42),
    },
    {
      start: 28,
      end: 84,
      color: ladderColors[4],
      startPos: getBoardRowCol(28),
      endPos: getBoardRowCol(84),
    },
    {
      start: 36,
      end: 44,
      color: ladderColors[5],
      startPos: getBoardRowCol(36),
      endPos: getBoardRowCol(44),
    },
    {
      start: 51,
      end: 67,
      color: ladderColors[6],
      startPos: getBoardRowCol(51),
      endPos: getBoardRowCol(67),
    },
    {
      start: 71,
      end: 91,
      color: ladderColors[7],
      startPos: getBoardRowCol(71),
      endPos: getBoardRowCol(91),
    },
    {
      start: 80,
      end: 100,
      color: ladderColors[8],
      startPos: getBoardRowCol(80),
      endPos: getBoardRowCol(100),
    },
  ];

  const [playersDistance, setPlayersDistance] = useState(0);

  const [diceNum, setDiceNum] = useState(0);

  let board = new Array(10).fill(0).map(() => {
    let temp = new Array(10).fill({
      label: ``,
      indexes: [],
    });
    return temp;
  });

  //have to set the snakes and ladder in the board
  ladders.forEach((ladder, i) => {
    // board arr ka hrr element apne starting and endng cheez ka track rkhega

    //NOTE: Starting and ending index ko rkhna h alag se

    const startIndRow = board.length - 1 - ladder.startPos.row;
    const startIndCol = board.length - 1 - ladder.startPos.col;

    const endIndRow = board.length - 1 - ladder.endPos.row;
    const endIndCol = board.length - 1 - ladder.endPos.col;

    board[startIndRow][startIndCol] = {
      label: `L${i + 1}_S`,
      indexes: [endIndRow, endIndCol],
      type: "ladder",
      position: "start",
    };
    board[endIndRow][endIndCol] = {
      label: `L${i + 1}_E`,
      indexes: [startIndRow, startIndCol],
      type: "ladder",
      position: "end",
    };

    // board[startIndRow][startIndCol] = `L${i + 1}_S`;
    // board[endIndRow][endIndCol] = `L${i + 1}_E`;
  });
  snakes.forEach((snake, i) => {
    const startIndRow = board.length - 1 - snake.startPos.row;
    const startIndCol = board.length - 1 - snake.startPos.col;

    const endIndRow = board.length - 1 - snake.endPos.row;
    const endIndCol = board.length - 1 - snake.endPos.col;

    board[startIndRow][startIndCol] = {
      label: `S${i + 1}_S`,
      indexes: [endIndRow, endIndCol],
      type: "snake",
      position: "start",
    };

    board[endIndRow][endIndCol] = {
      label: `S${i + 1}_E`,
      indexes: [startIndRow, startIndCol],
      type: "snake",
      position: "end",
    };

    // board[startIndRow][startIndCol] = `S${i + 1}_S`;

    // board[endIndRow][endIndCol] = `S${i + 1}_E`;
  });

  function handleRollDice() {
    let num = Math.floor(Math.random() * 6 + 1);

    setPlayersDistance((prev) => prev + num);

    setDiceNum(num);
  }

  useEffect(() => {
    if (playersDistance > 100) {
      alert("Player Won 🎉");
    }
  }, [playersDistance]);

  console.log("board: ", board);

  // TODO:
  // - First let's do without snakes and ladder , normal moving based on number on dice
  return (
    <div
      className={style.flex}
      style={{
        gap: "10px",
      }}
    >
      <div
        className={style.flexEnd}
        style={{
          gap: "2px",
        }}
      >
        <div
          style={{
            height: 62 * 10,
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "column",
          }}
        >
          <End playersDistance={playersDistance} />
          <Start playersDistance={playersDistance} />
        </div>

        <div>
          {board.map((row, rowI) => {
            return (
              // hr alternate mein indexes reverse ho jaenge

              <div className={style.flex}>
                {row.map((el, i) => {
                  const num =
                    rowI % 2 != 0
                      ? (board.length - 1 - rowI) * 10 + i + 1
                      : (board.length - 1 - rowI) * 10 +
                        (row.length - 1 - i) +
                        1;

                  // NOTE: ab yhn check krna h type kya h el ka , snake or ladder  --> using el.type
                  // NOTE: check krna h current position ki starting pr player khada h ya ending--> using el.position

                  //NOTE: if snake h toh hum starting se end mein push krenge , top to bottom
                  //NOTE: if ladder h toh hum starting se end mein push krenge , bottom to top
                  return (
                    <div
                      className={`${style.box} ${
                        num === playersDistance
                          ? style.boxActive
                          : style.boxNotActive
                      } ${style.flex}`}
                      style={{
                        fontSize: "11px",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          // justifyContent: "space-around",
                          // alignItems: "flex-end",
                          width: "100%",
                        }}
                      >
                        <p
                          style={{
                            position: "absolute",
                            top: 2,
                            left: 2,
                            color: el.type === "ladder" ? "green" : "red",
                          }}
                        >
                          {el?.label ? `(${el?.label})` : ""}
                        </p>
                        <span
                          style={{
                            fontWeight: "bold",

                            position: "absolute",
                            right: 2,
                            bottom: 2,
                            textAlign: "end",
                          }}
                        >
                          {num}
                        </span>
                        <p>{num === playersDistance && <Player />}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      {/* Controls */}
      <div className={style.flexCol}>
        <button onClick={handleRollDice}>Roll Dice</button>
        <p>Move : {diceNum}</p>
      </div>
    </div>
  );
};

export default Board;

export const Player = () => {
  return (
    <p
      style={{
        color: "red",
        fontWeight: "bold",
        fontSize: "15px",
        margin: 0,
        textAlign: "center",
        cursor: "default",
      }}
      title="Player"
      className={`${style.player} ${style.flex}`}
    >
      P
    </p>
  );
};

export const End = (props) => {
  const { playersDistance } = props;

  return (
    <div
      className={style.box}
      style={{
        backgroundColor: "green",
      }}
    >
      {" "}
      {playersDistance >= 100 ? <Player /> : ""}
    </div>
  );
};
export const Start = (props) => {
  const { playersDistance } = props;

  return (
    <div
      className={`${style.box} ${style.flex}`}
      style={{
        backgroundColor: "GrayText",
      }}
    >
      {" "}
      {playersDistance === 0 ? <Player /> : ""}
    </div>
  );
};
