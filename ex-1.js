let words = ["hello", "world"];

function getWordLengths(words) {
  let result = words.map(function(Word){
    return Word.length;
  })
  return "Output: " + result;
}

const result = getWordLengths(words);

console.log(result); // Output: [5, 5]
