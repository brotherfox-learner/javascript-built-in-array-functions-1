let words = ["apple", "cat", "dog", "elephant"];

function get5CharWords(words) {
  let filterWords = words.filter(function(tags){
      return tags.length >= 5
  }) 
  return "Output: " + filterWords
}

const result = get5CharWords(words);

console.log(result); // Output: ["apple", "elephant"]


//ใช้ ฟิลต่อกรองก่อน กรองแบบตัวอักษรมากว่า 5 ตัวน่าจะดี 
//ใช้ map เพื่อนำทั้งหมดมาแสดงผล สรุปไม่ต้องใช้