const todos = [
  { topic: "Doing pre-work", completed: true },
  { topic: "Workout", completed: false },
  { topic: "Playing computer games", completed: true },
  { topic: "Relax", completed: false },
  { topic: "Clean the room", completed: true },
];

//น่าจะต้องใช้แค่ ฟิวเตอร์ เพื่อเอาแค่ค่าของ .topic มาใช้ ตัด key ออก แต่ code
//สรุปดูจาก GPT แนะนำ map แล้ว ทำ ตัวแปร.topic ตามข้างบนจบเลย 

function getTodoTopics(todos) {
	return todos.map(function(show) {
	  return show.topic;
	});
  }
  
const result = "Output: " + getTodoTopics(todos);

  

getTodoTopics(todos);
console.log(result);

/* 
	Output:
	[
		'Doing pre-work',
		'Workout',
		'Playing computer games',
		'Relax',
		'Clean the room'
	]
*/
