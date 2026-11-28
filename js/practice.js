// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
const name = "Daniel";
const city = "Puslinch";
let visits = 0;

visits += 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) return "Child";
  else if (age < 65) return "Adult";
  else return "Senior";
}
show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));

// Task 3: Array of places
let arr = ["1", "2", "3", "4", "5"];
show(arr.length);

for (item of arr) {
  show(item);
}

// Task 4: Array of objects
let obj_arr = [
  { title: "coffee", category: "drink", price: 50 },
  { title: "water", category: "drink", price: 0 },
  { title: "bagel", category: "food", price: 500 },
  { title: "brick", category: "food", price: 34 },
];

for (item of obj_arr) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;
  for (item of items) {
    total += item.price;
  }
  return total;
}

show(`$${totalPrice(obj_arr)}`);
