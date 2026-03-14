//Pascal triangle pattern
function printPattern() {
  let rows = [
    [1, 4, 6, 4, 1],
    [1, 3, 3, 1],
    [1, 2, 1],
    [1, 1],
    [1]
  ];

  for (let i = 0; i < rows.length; i++) {
    let spaces = " ".repeat(i);
    let numbers = rows[i].join(" ");
    console.log(spaces + numbers);
  }
}

printPattern();
