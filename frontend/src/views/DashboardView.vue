<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <button class="btn-create">Create New Project</button>
      <div class="username-box">Username</div>
    </header>

    <main class="dashboard-main">
      <h1>Your Projects</h1>
      <div class="projects-grid">
        <div class="project-card">Project Name</div>
        <div class="project-card">Project Name</div>
        <div class="project-card">Project Name</div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background-color: white; /* Purple background */
  color: #000;
  font-family: Arial, sans-serif;
}

.dashboard-header {
  background-color: #C9B0F5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  height: 2.5rem;

}

.btn-create {
  background-color: #253b7d; /* Dark blue */
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
}

.btn-create:hover {
  background-color: #1c2d61;
}

.username-box {
  background-color: #5d2f91; /* Dark purple */
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
}

.dashboard-main {
  padding: 2rem;
}

.dashboard-main h1 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
}

.projects-grid {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.project-card {
  width: 160px;
  height: 100px;
  background-color: #BEC6F8;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: border 0.25s ease, transform 0.25s ease
}

.project-card:hover {
  background-color: #3647AF;
  font-weight: bold;
  color: white;
  cursor: pointer;
  transform: scale(1.03);
}
</style>