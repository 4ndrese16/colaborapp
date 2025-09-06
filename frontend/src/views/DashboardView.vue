<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <button class="btn-create" @click="showModal = true">Crear Nuevo Proyecto</button>
      <div class="username-box" @click="logout()">{{ username }}</div>
    </header>

    <main class="dashboard-main">
      <h1>Tus Proyectos</h1>
      <div v-if="boards.length === 0" class="no-projects-message">
        No hay proyectos creados todavía.
      </div>
      <div v-else class="projects-grid">
        <div v-for="board in boards" :key="board.id" class="project-card" @click="goToBoard(board.id)">
          {{ board.title }}
          <div class="board-quick-menu">
            <button class="delete-btn" @click.stop="deleteProject(board.id)">🗑️ Eliminar</button>
          </div>
        </div>
      </div>
    </main>

    <!-- Modal para nuevo proyecto -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h2>Nuevo Proyecto</h2>
        <form @submit.prevent="submitProject">
          <input v-model="newTitle" type="text" placeholder="Título" required />
          <textarea v-model="newDescription" placeholder="Descripción"></textarea>
          <input v-model="newDeadline" type="date" required />
          <div class="modal-buttons">
            <button type="submit" id="create-btn">Crear</button>
            <button type="button" @click="showModal = false" id="cancel-btn">Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>

import { getUserProfile } from '@/api/profile';

import { createBoard, fetchBoards, deleteBoard } from '@/api/boards';


export default {
  data() {
    return {
      username: '',
      boards: [],
      showModal: false,
      newTitle: '',
      newDescription: '',
      newDeadline: '',
    };
  },
  methods: {
    async fetchUser() {
      try {
        const user = await getUserProfile();
        this.username = user.username || 'Invitado';
      } catch (err) {
        console.error('Error al obtener usuario:', err.message);
      }
    },

    async submitProject() {
      try {
        const boardData = {
          title: this.newTitle,
          description: this.newDescription,
          deadline: this.newDeadline
        };

        const newBoard = await createBoard(boardData); // usa la función de API
        this.boards.push(newBoard);
        this.showModal = false;

        // Limpiar inputs
        this.newTitle = '';
        this.newDescription = '';
        this.newDeadline = '';
      } catch (err) {
        console.error('Error al crear el board:', err.message);
      }
    },

    async fetchBoards() {
      try {
        this.boards = await fetchBoards(); // usamos la función importada
      } catch (err) {
        console.error('Error al obtener boards:', err.message);
      }
    },

    async deleteProject(id) {
      if (confirm('¿Seguro que deseas eliminar este proyecto?')) {
        try {
          await deleteBoard(id);
          this.boards = this.boards.filter(board => board.id !== id); // actualizar vista
        } catch (err) {
          console.error('Error al eliminar el board:', err.message);
        }
      }
    },

    goToBoard(boardId) {
      this.$router.push(`/boards/${boardId}`);
    },

    logout() {
      localStorage.removeItem('token');
      this.username = '';
      this.$router.push('/login') // Ajusta según tu ruta de login
    }
  },

  async mounted() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.$router.push('/login'); // redirige si no está autenticado
      return;
    }

    try {
      const profile = await getUserProfile();
      this.username = profile.name || 'Invitado';
    } catch (err) {
      console.error('Error al obtener perfil:', err);
    }

    this.fetchBoards(); // cargar boards al montar el componente

  }
};

</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background-color: white;
  /* Purple background */
  color: #000;
}

.dashboard-header {
  background-color: #C9B0F5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  height: 3rem;

}

.btn-create {
  background-color: #253b7d;
  /* Dark blue */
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
  background-color: #5d2f91;
  /* Dark purple */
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

.no-projects-message {
  font-size: 1.5rem;
  color: #757575;
  text-align: center;
  margin-top: 20rem;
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

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}

.modal {
  background: white;
  padding: 1.5rem;
  padding-right: 2rem;
  border-radius: 12px;
  width: 20rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.modal h2 {
  margin-bottom: 1rem;
}

.modal input,
.modal textarea {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.5rem;
  font-size: 0.9rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.modal textarea {
  resize: vertical;
}

.modal-buttons {
  display: flex;
  justify-content: space-between;
}

.modal-buttons button {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.modal-buttons #create-btn {
  background-color: #2E84F5;
  color: white;
}

.modal-buttons #cancel-btn {
  background-color: #757474;
  color: white;
}

/* Botón de eliminar oculto por defecto */
.delete-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  display: none;
  background-color: #ff4d4d;
  color: white;
  border: none;
  padding: 4px 8px;
  font-size: 0.8rem;
  border-radius: 4px;
  cursor: pointer;
}

/* Mostrar botón solo en hover */
.project-card:hover .delete-btn {
  display: block;
}
</style>