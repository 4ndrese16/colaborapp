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
        <button @click="createList">Listas +</button>
        <button>Tareas +</button>
        <button>Etiquetas +</button>
        <button>Colaboradores +</button>
      </div>
    </section>

    <!-- Área principal con listas -->
    <main class="lists-container">
    <!-- Drag-and-drop wrapper -->
    <draggable
      v-model="lists"
      item-key="id"
      direction="horizontal"
      @end="onDragEnd"
      class="drag-area"
    >
      <template #item="{ element: list }">
        <div class="list-column">
          <div class="list-header">
            <div v-if="editingListId === list.id">
              <input
                v-model="editedTitle"
                @change="updateListTitle(list)"
                @keyup.enter="updateListTitle(list)"
                class="input-edit"
                autofocus
              />
            </div>
            <div v-else @click="enableEdit(list)">
              <h3>{{ list.title }}</h3>
            </div>
            <!-- Botón opciones -->
            <button class="list-options" @click="deleteListHandler(list.id)">🗑️</button>       
          </div>
          <div class="task-card" v-for="task in list.tasks" :key="task.id">
            {{ task.title }}
          </div>
        </div>
      </template>
    </draggable>
  </main>
  </div>
</template>

<script>
import draggable from 'vuedraggable';
import { getBoard } from '@/api/boards';
import { getListsByBoard, createList, updateList, deleteList } from '@/api/lists';
import { getUserProfile } from '@/api/profile'; // si deseas mostrar el nombre

export default {
  components: {
    draggable
  },
  data() {
    return {
      boardId: null,
      boardTitle: '',
      lists: [],
      username: '',
      editingListId: null, // <- ID de la lista que se está editando
      editedTitle: '',     // <- Título temporal mientras se edita
      openMenuId: null, // <-- para controlar qué menú está abierto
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
      const lists = await getListsByBoard(this.boardId);
      this.lists = lists; // cada lista puede incluir un array `tasks`
    } catch (err) {
      console.error('Error al cargar proyecto:', err.message);
    }
  },
  methods: {
    async createList() {
      try {
        const newList = await createList({
          title: 'Lista',
          position: this.lists.length, // o la lógica que uses para el orden
          boardId: this.boardId
        });
        this.lists.push(newList);
      } catch (err) {
        console.error('Error al crear lista:', err.message);
      }
    },
    enableEdit(list) {
      this.editingListId = list.id;
      this.editedTitle = list.title;
    },

    async updateListTitle(list) {
      try {
        // Solo actualiza si cambió el título
        if (list.title !== this.editedTitle.trim()) {
          const updated = await updateList(list.id, {
            title: this.editedTitle.trim()
          });
          list.title = updated.title; // actualiza el título en la UI
        }
      } catch (err) {
        console.error('Error al actualizar lista:', err.message);
      } finally {
        this.editingListId = null;
        this.editedTitle = '';
      }
    },

    async deleteListHandler(listId) {
      try {
        await deleteList(listId);
        this.lists = this.lists.filter(l => l.id !== listId);
      } catch (err) {
        console.error('Error al borrar lista:', err.message);
      } finally {
        this.openMenuId = null;
      }
    },

    async onDragEnd() {
      // Cuando se suelta una lista
      console.log("Nuevo orden:", this.lists.map((l) => l.id));

      // 🔧 Aquí actualizas posiciones en el backend
      this.lists.forEach(async (list, index) => {
        try {
          await updateList(list.id, { position: index });
        } catch (err) {
          console.error("Error al actualizar orden:", err.message);
        }
      });
    },
  }
};
</script>

<style scoped>
.board-view-container {
  background-color: #fefefe;
  min-height: 100vh;
}

.main-header {
  background-color: #C9B0F5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  height: 3.5rem;
}

.btn-dashboard {
  background-color: #253b7d;
  /* Dark blue */
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
}

.user-box {
  background-color: #5d2f91;
  /* Dark purple */
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
}

.sub-header {
  background-color: #a785d8;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 2rem;
  height: 2rem;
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

.lists-container .drag-area {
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

.list-header:hover .list-options {
  display: block;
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
  padding: 0.5rem 0.5rem;
  cursor: pointer;
  display: none;
}

.input-edit {
  width: 90%;
  margin-top: 1rem;
  padding: 0.3rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 10px;
  background-color: #7d91df;
  font-family: 'Lexend', sans-serif;
}

</style>
