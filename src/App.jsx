<div className="header">
  <h1>Task Tracker</h1>
  <div className="stats">
    <div>
      {tasks.length}
      <span>Total Tasks</span>
    </div>
    <div>
      {tasks.filter(t => t.completed).length}
      <span>Completed</span>
    </div>
    <div>
      {tasks.filter(t => !t.completed).length}
      <span>Remaining</span>
    </div>
  </div>
</div>
