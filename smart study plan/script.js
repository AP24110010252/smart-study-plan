let tasks = [];

function addTask() {
  let name = document.getElementById("taskName").value;
  let time = parseInt(document.getElementById("taskTime").value);
  let priority = parseInt(document.getElementById("taskPriority").value);

  if (name === "" || isNaN(time)) {
    alert("Please enter valid task details");
    return;
  }

  tasks.push({
    name: name,
    time: time,
    priority: priority
  });

  displayTasks();

  document.getElementById("taskName").value = "";
  document.getElementById("taskTime").value = "";
}

function displayTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    let priorityText = task.priority === 3 ? "High" : task.priority === 2 ? "Medium" : "Low";

    let li = document.createElement("li");
    li.innerHTML = `${task.name} - ${task.time} hrs - ${priorityText} Priority`;
    taskList.appendChild(li);
  });
}

function generateSchedule() {
  let availableTime = parseInt(document.getElementById("availableTime").value);

  if (isNaN(availableTime)) {
    alert("Please enter available time");
    return;
  }

  // Greedy Algorithm: sort by priority high to low, then less time
  tasks.sort((a, b) => {
    if (b.priority === a.priority) {
      return a.time - b.time;
    }
    return b.priority - a.priority;
  });

  let bestSchedule = [];
  let bestPriority = 0;
  let bestTime = 0;

  // Backtracking Algorithm
  function backtrack(index, currentSchedule, currentTime, currentPriority) {
    if (currentTime > availableTime) {
      return;
    }

    if (currentPriority > bestPriority) {
      bestPriority = currentPriority;
      bestSchedule = [...currentSchedule];
      bestTime = currentTime;
    }

    if (index === tasks.length) {
      return;
    }

    // Include current task
    backtrack(
      index + 1,
      [...currentSchedule, tasks[index]],
      currentTime + tasks[index].time,
      currentPriority + tasks[index].priority
    );

    // Exclude current task
    backtrack(index + 1, currentSchedule, currentTime, currentPriority);
  }

  backtrack(0, [], 0, 0);

  displayOutput(bestSchedule, bestTime, availableTime);
}

function displayOutput(schedule, usedTime, availableTime) {
  let output = document.getElementById("output");

  if (schedule.length === 0) {
    output.innerHTML = "No task can be scheduled.";
    return;
  }

  let result = "<h3>Selected Tasks:</h3>";

  schedule.forEach((task) => {
    let priorityText = task.priority === 3 ? "High" : task.priority === 2 ? "Medium" : "Low";
    result += `<p>${task.name} - ${task.time} hrs - ${priorityText} Priority</p>`;
  });

  result += `<h3>Total Time Used: ${usedTime} hrs</h3>`;
  result += `<h3>Remaining Time: ${availableTime - usedTime} hrs</h3>`;

  output.innerHTML = result;
}