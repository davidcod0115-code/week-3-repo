require("dotenv").config()

const { error } = require("console");
const express = require('express');
const app = express();
app.use(express.json());

let todos = [
    {id: 1, task: 'learn Node.js', completed: false},
    {id: 2, task: 'build CRUD API', completed: false},
];

app.get('/todos', (req, res) => {
    res.status(200).json(todos);
});

const fs = require('fs');
const path = require('path');

// Path to the todos JSON file
const todosFilePath = path.join(__dirname, 'todos.json');

// Function to load todos from file
function loadTodos() {
  try {
    if (fs.existsSync(todosFilePath)) {
      const data = fs.readFileSync(todosFilePath, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading todos:', error);
  }
  // Return empty array if file doesn't exist or there's an error
  return [];
}

// Function to save todos to file
function saveTodos(todos) {
  try {
    fs.writeFileSync(todosFilePath, JSON.stringify(todos, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error saving todos:', error);
    return false;
  }
}


//create todos
app.post('/todos', (req, res) => {
    if (!req.body.task){
        return res.status(400).json({error: "task field is required"});
    }
//creating new todos
    const newTodo = {id: todos.length + 1, ...req.body.task };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

//get all todos
app.get("/todos", (req, res) => { 
const todos = loadTodos(); 
res.json(todos); 
});

//get todos by ID
app.get("/todos/:id", (req, res) => { 
const todos = loadTodos(); 
const todo = todos.find(t => t.id == req.params.id); 
if (!todo) { 
return res.status(404).json({ error: "Todo not found" }); 
} 
res.json(todo); 
});

//Delete todos
app.delete("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id  !== id);
    if (todos.length === initialLength)
        return res.status(404).json({error: 'not found'});
    res.status(204).send();
});

//getting active todos
app.get("/todos/active", (req, res) => { 
const todos = loadTodos(); 
const active = todos.filter(t => t.completed === false); 
res.json(active); 
});

//start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>{
    console.log(`server is active on port  ${PORT}`)
});
