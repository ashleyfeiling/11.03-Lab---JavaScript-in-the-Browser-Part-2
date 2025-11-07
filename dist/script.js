// Global Variables
let newTaskTextbox;
let taskList;

// Task 5: Function to remove a task
function removeTask(event) {
    // event.target is the button (❌) that was clicked.
    const doneButton = event.target;
    
    // Get the parent element (the <li>)
    const listItem = doneButton.parentNode; 
    
    // Get the list container (the <ol>)
    const listContainer = listItem.parentNode; 
    
    // Remove the <li> from the <ol>
    listContainer.removeChild(listItem);
}

// Task 2 & 5: Function to add a new task item to the list
function addTask(task) {
    // Create the new <li> element
    console.log(task);
    const listItem = document.createElement('li');
    const listContainer = document.getElementById('orderList');
    
    // Set the <li>'s innerHTML including the task text and the 'done' button
    listItem.innerHTML = `<span>${task}</span>
                          <button class="done-btn">❌</button>`; 
    
    // Append the new <li> to the <ol> node
    listContainer.appendChild(listItem); 
    
    // Task 5: Register the removeTask handler for the new 'done' button
    const doneButton = listItem.querySelector('.done-btn');
    doneButton.addEventListener('click', removeTask);
}

// Task 2, 3, 4: Handle Add button click or Enter key
function addBtnClick() {
    console.log('Button clicked!');
    // Get the text and use trim() to remove surrounding whitespace
    const taskText = newTaskTextbox.value.trim(); 
    console.log(taskText);
    // Task 4: Prevent Empty Tasks
    if (taskText === "") {
        return;
    }
    
    // Add the task to the list
    addTask(taskText);

    // Task 3: Clear the textbox and put focus back
    newTaskTextbox.value = "";
    newTaskTextbox.focus();
}

// Task 3: Keyup event handler for Enter key support
function handleKeyup(event) {
    if (event.key === 'Enter') {
        addBtnClick();
    }
}

// Task 2: domLoaded() - Initialization function
function domLoaded() {
    // Initialize global references
    newTaskTextbox = document.getElementById('newTask');
    taskList = document.getElementById('taskList');
    const addBtn = document.getElementById('addBtn');

    // Register event handlers
    addBtn.addEventListener('click', addBtnClick);
    newTaskTextbox.addEventListener('keyup', handleKeyup);
    
    // Attach the removeTask listener to the initial dummy tasks
    document.querySelectorAll('.done-btn').forEach(button => {
        button.addEventListener('click', removeTask);
    });
    
    // Set initial focus
    newTaskTextbox.focus();
}

// Ensure domLoaded runs when the page is fully loaded
document.addEventListener('DOMContentLoaded', domLoaded);