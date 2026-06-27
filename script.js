// script.js

// STEP 1: Grab the elements we need from the page.
const input  = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list   = document.getElementById("taskList");
console.log(input, addBtn, list);

// STEP 2: Our data. This array is the SINGLE SOURCE OF TRUTH.
// Every task will be an object holding its text and whether it is done.
let tasks = [
  { text: "Buy milk",   done: false },  // index 0
  { text: "Call mum",   done: true  },  // index 1
];

tasks.push({ text: "Study", done: false }); // add to the end
tasks.splice(1, 1);                         // remove 1 item at index 1

// Example of one task once added: { text: "Buy milk", done: false }
// STEP 3: Add a new task.
function addTask() {
  const text = input.value.trim();   // .trim() removes spaces at the ends

  if (text === "") return;           // ignore empty input, stop here
  tasks.push({ text: text, done: false });  // add to our array
  input.value = "";                  // clear the box for the next task
  render();                          // redraw the screen from the array
}
// STEP 4: Draw the list on the screen FROM the array.
function render() {
  list.innerHTML = "";               // wipe what is there first

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    li.textContent =task.text;

    li.addEventListener("click", function () {
  tasks[index].done = !tasks[index].done;  // flip true <-> false
  render();                                // redraw to show the change
});

    if (task.done) li.classList.add("done");   // cross it out completed

const del = document.createElement("button");
del.textContent = "✕";          // the X symbol
del.className = "delete";

del.addEventListener("click", function (e) {
  e.stopPropagation();               // stop this click also toggling "done"
  tasks.splice(index, 1);            // remove 1 item at this position
  render();
});
li.appendChild(del);
    list.appendChild(li);            // put the <li> inside the <ul>
  });
}
// STEP 5: Wire up the events so the button actually works.
addBtn.addEventListener("click", addTask);

// Bonus: let the user press Enter instead of clicking Add.
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});
