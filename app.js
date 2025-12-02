const path = require('path');
const { addTask, listTasks } = require('./taskManager');
const { saveTasks, loadTasks } = require('./fileHandler');

const filePath = path.join(__dirname, 'tasks.json');

// 1. Load existing tasks
let tasks = loadTasks(filePath);

// 2. Add tasks (temporary)
addTask(tasks, "Finish LaunchCode assignment");
addTask(tasks, "Learn Node modules");

// 3. List tasks
listTasks(tasks);

// 4. Save tasks
saveTasks(filePath, tasks);
