// Prints the coordinates of an n x n matrix, row by row.
function matrix(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      row += "[" + i + "," + j + "]";
    }
    console.log(row);
  }
}

matrix(3);
