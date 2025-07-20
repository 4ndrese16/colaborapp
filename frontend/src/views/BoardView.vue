<template>
  <div class="board-view-container">
    <!-- Header superior -->
    <header class="main-header">
      <button @click="$router.push('/dashboard')" class="btn-dashboard">Dashboard</button>
      <div class="user-box">Username</div>
    </header>

    <!-- Subheader con nombre del proyecto y secciones -->
    <section class="sub-header">
      <h2 class="project-title">{{ boardTitle }}</h2>
      <div class="menu-buttons">
        <button>Listas  +</button>
        <button>Tareas  +</button>
        <button>Etiquetas  +</button>
        <button>Colaboradores  +</button>
      </div>
    </section>

    <!-- Área principal con listas -->
    <main class="lists-container">
      <div v-for="list in lists" :key="list.id" class="list-column">
        <div class="list-header">
          <h3>{{ list.title }}</h3>
          <button class="list-options">⋯</button>
        </div>
        <div class="task-card" v-for="task in list.tasks" :key="task.id">
          {{ task.title }}
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { getBoard } from '@/api/boards';
// import { getListsByBoard } from '@/api/lists';
import { getUserProfile } from '@/api/profile'; // si deseas mostrar el nombre

export default {
  data() {
    return {
      boardId: null,
      boardTitle: '',
      lists: [],
      username: ''
    };
  },
  async mounted() {
    try {
      this.boardId = this.$route.params.id;

      // Obtener nombre de usuario
      const user = await getUserProfile();
      this.username = user.name || 'Invitado';

      // Obtener board
      const board = await getBoard(this.boardId);
      this.boardTitle = board.title;

      // Obtener listas con sus tareas (si lo deseas así)
      // const lists = await getListsByBoard(this.boardId);
      // this.lists = lists; // cada lista puede incluir un array `tasks`
    } catch (err) {
      console.error('Error al cargar proyecto:', err.message);
    }
  }
};
</script>

<style scoped>
.board-view-container {
  font-family: Arial, sans-serif;
  background-color: #fefefe;
  min-height: 100vh;
}

.main-header {
  background-color: #d1b9f4;
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
}

.btn-dashboard {
  background-color: #2e3d91;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
}

.user-box {
  background-color: #4b2170;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
}

.sub-header {
  background-color: #a785d8;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 2rem;
}

.project-title {
  color: white;
  font-size: 1.5rem;
}

.menu-buttons button {
  background-color: #e6d6fb;
  border: none;
  margin-left: 0.5rem;
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  cursor: pointer;
}

.lists-container {
  display: flex;
  gap: 1rem;
  padding: 2rem;
  overflow-x: auto;
}

.list-column {
  background-color: #c3cdf7;
  padding: 1rem;
  border-radius: 10px;
  width: 250px;
  min-height: 300px;
  flex-shrink: 0;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-card {
  background-color: white;
  padding: 0.75rem;
  border-radius: 6px;
  margin-top: 1rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.list-options {
  background: white;
  border: none;
  border-radius: 10px;
  padding: 0 0.5rem;
  cursor: pointer;
}
</style>
