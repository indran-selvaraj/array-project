
MEC-Jul2025
Batch13
Upcoming
Woohoo, no work due in soon!

Announce something to your class

Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 10:3810:38
Array Project

index.html
HTML

script.js
JavaScript

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 12 Aug12 Aug
number guess game

app.js
JavaScript

game.html
HTML

game.js
JavaScript

index.html
HTML

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 11 Aug11 Aug
form validation

index.html
HTML

login.html
HTML

script.js
JavaScript

style.css
CSS

welcome.html
HTML

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 7 Aug7 Aug
fill the form
https://forms.gle/KsBMTz3z2jf9eVYG6

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 7 Aug7 Aug
emoji face

index.html
HTML

style.css
CSS

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 7 Aug7 Aug
Dancing robot

index.html
HTML

style.css
CSS

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 31 Jul31 Jul
sql

Java-9.2-MySQL.pdf
PDF

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 30 Jul30 Jul
class

16-set.pdf
PDF

17-Map.pdf
PDF

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 29 Jul29 Jul (Edited 29 Jul)
class

08-Class and object.docx
Microsoft Word

09-Inheritance.docx
Microsoft Word

10-Polymorphism.docx
Microsoft Word

11-Abstraction.pdf
PDF

12-Interface.pdf
PDF

13-list1..pdf
PDF

14-Stack.pdf
PDF

15-Queue1.pdf
PDF

Add class comment…


Post by Mukilan Selvaraj
Mukilan Selvaraj
Created 26 Jul26 Jul
import java.util.*;

class Main {

    // Node class for BST
    static class Node {
        int data;
        Node left, right;

        Node(int data) {
            this.data = data;
            left = right = null;
        }
    }

    // Insert value into BST
    public static Node insert(Node root, int val) {
        if (root == null) return new Node(val);

        if (val < root.data)
            root.left = insert(root.left, val);
        else if (val > root.data)
            root.right = insert(root.right, val);

        return root;
    }

    // Search in BST
    public static boolean search(Node root, int key) {
        if (root == null) return false;
        if (root.data == key) return true;
        if (key < root.data)
            return search(root.left, key);
        else
            return search(root.right, key);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Node root = null;

        // Input values until -1
        while (true) {
            int val = sc.nextInt();
            if (val == -1)
                break;
            root = insert(root, val);
        }

        // Read the search value
        int key = sc.nextInt();

        // Search and print result
        if (search(root, key))
            System.out.println("Found");
        else
            System.out.println("Not Found");
    }
}

Add class comment…

// Get DOM Element
const inputBox = document.getElementById("inputArray");
const sortBtn = document.querySelector(".sortBtn");
const sumBtn = document.querySelector(".sum");
const reverseBtn = document.querySelector(".reverseBtn");
const findEvenBtn = document.querySelector(".findEvenBtn");
const findOddBtn = document.querySelector(".findOddBtn");
const outputBox = document.querySelector(".output-box");

// Function to parse input and return an array of numbers
function parseInput() {
  const input = inputBox.value.trim();
  if (!input) {
    alert("Please enter some numbers.");
    return [];
  }
  // split input by spaces or commas, convert to numbers, and filter out invalid entries
  return input
    .split(/[\s,]+/)
    .map(Number)
    .filter((n) => !isNaN(n));
}

// Sort the array in ascending order
sortBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const sortedNumbers = [...numbers].sort((a, b) => a - b);
  outputBox.textContent = `Sorted Numbers: ${sortedNumbers.join(", ")}`;
});

// Calculate the sum
sumBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  outputBox.textContent = `Sum: ${sum}`;
});

// Reverse the array
reverseBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const reversed = [...numbers].reverse();
  outputBox.textContent = `Reversed: ${reversed.join(", ")}`;
});

// Find even numbers
findEvenBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const even = numbers.filter((num) => num % 2 === 0);
  outputBox.textContent = `Even Numbers: ${even.join(", ")}`;
});

// Find odd numbers
findOddBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const odd = numbers.filter((num) => num % 2 !== 0);
  outputBox.textContent = `Odd Numbers: ${odd.join(", ")}`;
});