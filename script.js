function knightMoves(start, end) {
  const moves = [
    [1, 2],
    [2, 1],
    [-1, 2],
    [2, -1],
    [1, -2],
    [-2, 1],
    [-1, -2],
    [-2, -1],
  ];
  const visited = new Set();
  const queue = [
    {
      position: start,
      parent: null,
    },
  ];

  while (queue.length > 0) {
    const current = queue.shift();
    if (current.position.join(",") === end.join(",")) {
      //reconstruct path
      reconstructPath(current);
      break;
    } else {
      //generate moves
      const possibleMoves = moves.map((move) => {
        return [move[0] + current.position[0], move[1] + current.position[1]];
      });
      //check if moves are in bounds
      const inBoundsMoves = possibleMoves.filter((move) => {
        return move[0] >= 0 && move[0] < 8 && move[1] >= 0 && move[1] < 8;
      });
      //check if any are visited
      const validMoves = inBoundsMoves.filter((move) => {
        return !visited.has(move.join(","));
      });
      //for each valid move
      validMoves.forEach((move) => {
        //mark as visited
        visited.add(move.join(","));
        //store parent
        //enqueue
        queue.push({ position: move, parent: current });
      });
    }
  }
}

function reconstructPath(current) {
  const path = [];
  let temp = current;
  while (temp !== null) {
    path.unshift(temp.position);
    temp = temp.parent;
  }
  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
  path.forEach((pos) => console.log(pos));
}
