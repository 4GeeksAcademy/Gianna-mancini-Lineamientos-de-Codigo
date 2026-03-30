function contarLetras (str) {
  const count = {}
  
    str = str.toLowerCase();
  const array = str.split('')
  array.forEach(letra => {
    if (letra === ' ') return;
  
    if (count[letra]) {
      count[letra] += 1;
    } else {
      count[letra] = 1;
    }
  })
  return count;
  }
  console.log(contarLetras("Hola Chocolate"));
