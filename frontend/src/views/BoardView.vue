<template>
  <div class="board-view-container">
    <!-- Header superior -->
    <header class="main-header">
      <button @click="$router.push('/dashboard')" class="btn-dashboard">Dashboard</button>
      <button class="user-menu" @click="toggleDropdown">
        {{ username }}
        <span v-if="invitations.length" class="badge">{{ invitations.length }}</span>

        <div v-if="showDropdown" class="dropdown">
          <button class="btn-logout" @click="logout">Cerrar sesión</button>
          <router-link to="/terms">Términos de Uso</router-link>
          <h4>Invitaciones</h4>
          <div v-if="invitations.length === 0">No tienes invitaciones</div>
          <div v-for="invite in invitations" :key="invite.id" class="invitation-item">
            {{ invite.board.title }}
            <div class="invite-actions">
              <button class="accept-inv" @click="respondInvitation(invite.id, 'accepted')">Aceptar</button>
              <button class="reject-inv" @click="respondInvitation(invite.id, 'rejected')">Rechazar</button>
            </div>
          </div>
        </div>
      </button>
    </header>

    <!-- Subheader con nombre del proyecto y secciones -->
    <section class="sub-header">
      <h2 class="project-title">{{ boardTitle }}</h2>
      <div class="menu-buttons">
        <button @click="createList">Listas +</button>
        <button @click="openTaskModal">Tareas +</button>
        <button v-if="isOwner" @click="showCollaboratorModal = true">Colaboradores +</button>
      </div>
    </section>

    <!-- Modal para tareas -->
    <div v-if="showTaskModal" class="modal-overlay">
      <div class="modal">
        <h2>Nueva Tarea</h2>
        <form @submit.prevent="createTaskHandler">
          <input v-model="newTask.title" type="text" placeholder="Título" required />
          <textarea v-model="newTask.description" placeholder="Descripción"></textarea>
          <input v-model="newTask.deadline" type="date" required />
          <div class="modal-buttons">
            <button type="submit" id="create-btn">Crear</button>
            <button type="button" @click="showTaskModal = false" id="cancel-btn">Cancelar</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal para invitar colaboradores -->
    <div v-if="showCollaboratorModal" class="modal-overlay">
      <div class="modal">
        <h2>Invitar colaborador</h2>
        <form @submit.prevent="sendInvitation">
          <input v-model="inviteEmail" type="email" placeholder="Email del colaborador" required />
          <div class="modal-buttons">
            <button type="submit">Enviar</button>
            <button type="button"
              @click="() => { showCollaboratorModal = false; inviteEmail = ''; inviteError = '' }">Cerrar</button>
          </div>
        </form>
        <p v-if="inviteError" class="error">{{ inviteError }}</p>
        <div v-if="isOwner && collaborators.length > 0" class="collaborators-list">
          <h3>Listado de colaboradores</h3>
          <div class="collaborator" v-for="col in collaborators" :key="col.invitee.id">
            {{ col.invitee.name }} ({{ col.invitee.email }})
            <button class="btn-remove-collaborator" @click="removeCollaboratorHandler(col.invitee.id)">❌
              Eliminar</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Área principal con listas -->
    <main class="lists-container">
      <!-- Drag-and-drop wrapper -->
      <draggable v-model="lists" item-key="id" direction="horizontal" @end="onListDrop" class="drag-area">
        <template #item="{ element: list }">
          <div class="list-column">
            <div class="list-header">
              <div v-if="editingListId === list.id">
                <input v-model="editedTitle" @change="updateListTitle(list)" @keyup.enter="updateListTitle(list)"
                  class="input-edit" autofocus />
              </div>
              <div v-else @click="enableEdit(list)">
                <h3>{{ list.title }}</h3>
              </div>
              <!-- Botón opciones -->
              <button class="list-options" @click="deleteListHandler(list.id)">🗑️</button>
            </div>
            <draggable v-model="tasksByList[list.id]" group="{ name: 'tasks', pull: true, put: true }" item-key="id"
              @change="onTaskChange($event, list.id)" class="tasks-container" :data-list-id="list.id">
              <template #item="{ element: task }">
                <div class="task-card">
                  <div class="task-header">
                    <div class="task-title">
                      {{ task.title }}
                      <div class="showDetails">
                        <p><strong>Descripción:</strong> {{ task.description }}</p>
                        <p><strong>Fecha límite:</strong> {{ task.deadline }}</p>
                      </div>
                    </div>
                    <div class="task-delete">
                      <button class="task-options" @click="deleteTaskHandler(task.id)">🗑️</button>
                    </div>
                  </div>

                </div>
              </template>
            </draggable>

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
import { createTask, getTasksByList, moveTask, deleteTask } from '@/api/tasks';
import { getUserProfile } from '@/api/profile'; // si deseas mostrar el nombre
import { inviteCollaborator, getInvitations, acceptInvitation, rejectInvitation, getCollaborators, removeCollaborator } from '@/api/invitations';
import { reactive } from 'vue';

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
      showTaskModal: false,
      showCollaboratorModal: false,
      inviteEmail: '',
      inviteError: '',
      newTask: { title: '', description: '', deadline: '', listId: '' },
      showDropdown: false,
      invitations: [],
      collaborators: [],
      isOwner: false,
      tasksByList: reactive({}) // { listId: [tasks]
    };
  },
  async mounted() {
    try {
      this.boardId = this.$route.params.id;

      // Obtener nombre de usuario
      const user = await getUserProfile();
      this.username = user.name || 'Invitado';
      this.userEmail = user.email; // para invitaciones
      console.log("👤 Usuario:", user, user.id);


      // Obtener board
      const board = await getBoard(this.boardId);
      this.boardTitle = board.title;
      console.log("📌 Board cargado:", board);

      // Obtener listas con sus tareas (si lo deseas así)
      const lists = await getListsByBoard(this.boardId);
      this.lists = lists; // cada lista puede incluir un array `tasks`

      // cargar tareas directamente en tasksByList
      for (const list of this.lists) {
        const tasks = await getTasksByList(list.id);
        this.tasksByList[list.id] = tasks.sort((a, b) => a.position - b.position);
      }

      // Verificar si el usuario es el dueño
      this.isOwner = (
        board.userId === user.id ||
        (board.User && board.User.id === user.id)
      );

      // Si es dueño, carga colaboradores
      if (this.isOwner) {
        this.collaborators = await getCollaborators(this.boardId);
      }

      await this.fetchInvitations();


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

    async onListDrop() {
      console.log("Nuevo orden de listas:", this.lists.map(l => l.id));
      this.lists.forEach(async (list, index) => {
        try {
          await updateList(list.id, { position: index });
        } catch (err) {
          console.error("Error al actualizar orden de listas:", err.message);
        }
      });
    },

    openTaskModal() {
      if (this.lists.length === 0) {
        alert('⚠️ No puedes crear tareas sin listas.');
        return;
      }
      this.showTaskModal = true;
    },

    async createTaskHandler() {
      try {
        const firstList = this.lists[0];
        const listId = firstList.id;

        const newTask = await createTask({
          title: this.newTask.title,
          description: this.newTask.description,
          deadline: this.newTask.deadline
            ? new Date(this.newTask.deadline)
            : null,
          listId: firstList.id
        });

        console.log(newTask.deadline);

        if (!this.tasksByList[listId]) this.tasksByList[listId] = [];
        // la enviamos al final visualmente
        this.tasksByList[listId].push(newTask);
        // y reindexamos para que posiciones queden 0..n-1
        await this.reindexList(listId);

        // limpiar formulario
        this.newTask.title = '';
        this.newTask.description = '';
        this.newTask.deadline = '';
        this.showTaskModal = false;
      } catch (err) {
        console.error('Error al crear tarea:', err.message);
      }
    },

    async reindexList(listId) {
      const arr = this.tasksByList[listId] || [];
      const updates = arr.map((t, idx) =>
        moveTask(t.id, { listId, position: idx })
      );
      await Promise.all(updates);
    },

    // Se dispara al mover dentro de la misma lista o entre listas
    async onTaskChange(evt, targetListId) {
      try {
        console.log("🔍 Cambio detectado:", {
          targetListId,
          added: evt.added,
          removed: evt.removed,
          moved: evt.moved
        });

        // Caso A: mover dentro de la misma lista
        if (evt.moved) {
          await this.reindexList(targetListId);
          return;
        }

        // Caso B: llegada desde otra lista
        if (evt.added) {
          const task = evt.added.element;
          const newIndex = evt.added.newIndex;

          await moveTask(task.id, {
            listId: targetListId,
            position: newIndex
          });

          await this.reindexList(targetListId);
        }

        // Caso C: salió de una lista (se debe reindexar la lista origen)
        if (evt.removed) {
          const fromListId = evt.removed.element.listId;
          if (fromListId) {
            await this.reindexList(fromListId);
          }
        }
      } catch (err) {
        console.error("❌ Error en onTaskChange:", err);
      }
    },

    async deleteTaskHandler(taskId) {
      try {
        await deleteTask(taskId);
        // Remover la tarea de tasksByList
        for (const listId in this.tasksByList) {
          this.tasksByList[listId] = this.tasksByList[listId].filter(t => t.id !== taskId);
        }
      } catch (err) {
        console.error('Error al borrar tarea:', err.message);
      }
    },

    logout() {
      localStorage.removeItem('token');
      this.username = '';
      this.$router.push('/login') // Ajusta según tu ruta de login
    },

    async sendInvitation() {
      try {
        const boardId = this.$route.params.id;

        // 🚫 Validar que el email no sea el mismo del usuario actual
        if (this.inviteEmail === this.$userEmail) {
          this.inviteError = "No puedes invitarte a ti mismo.";
          return;
        }

        const res = await inviteCollaborator(boardId, this.inviteEmail);
        alert(res.message || 'Invitación enviada');
        this.showCollaboratorModal = false;
        this.inviteEmail = '';
        this.inviteError = '';
      } catch (err) {
        this.inviteError = err.message;
      }
    },

    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },

    async fetchInvitations() {
      try {
        this.invitations = await getInvitations();
      } catch (err) {
        console.error('❌ Error al obtener invitaciones:', err.message);
      }
    },

    async respondInvitation(inviteId, action) {
      try {
        if (action === 'accepted') {
          await acceptInvitation(inviteId);
          alert('✅ Invitación aceptada');
        } else {
          await rejectInvitation(inviteId);
          alert('❌ Invitación rechazada');
        }

        // Quitar invitación de la lista
        this.invitations = this.invitations.filter(inv => inv.id !== inviteId);

      } catch (err) {
        console.error('❌ Error al responder invitación:', err.message);
      }
    },

    async fetchCollaborators() {
      try {
        this.collaborators = await getCollaborators(this.boardId);
      } catch (err) {
        console.error("❌ Error al obtener colaboradores:", err.message);
      }
    },

    async removeCollaboratorHandler(userId) {
      try {
        await removeCollaborator(this.boardId, userId);
        this.collaborators = this.collaborators.filter(c => c.invitee.id !== userId);
      } catch (err) {
        console.error("❌ Error al eliminar colaborador:", err);
      }
    }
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
  font-family: 'Lexend', sans-serif;
}

.btn-dashboard:hover {
  background-color: #1c2d61;
}

.user-menu {
  background-color: #5d2f91;
  /* Dark purple */
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-family: 'Lexend', sans-serif;
  border: none;
}

.user-menu:hover {
  background-color: #4a2373;
  cursor: pointer;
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

.showDetails {
  display: none;
}

.task-card:hover .showDetails {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.85rem;
  transform: scale(1.02);
  transition: border 0.25s ease, transform 0.25s ease
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-header:hover .task-options {
  display: block;
}

.task-options {
  background: #ff4d4d;
  border: none;
  border-radius: 10px;
  padding: 0.5rem 0.5rem;
  cursor: pointer;
  display: none;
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
  text-align: center;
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

.badge {
  background: #ff3b30;
  color: white;
  font-size: 12px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 50%;
  margin-left: 4px;
}

.dropdown {
  position: absolute;
  top: 4rem;
  right: 2rem;
  margin-top: 6px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  padding: 10px;
  color: #000
}

.btn-logout {
  display: block;
  width: 100%;
  padding: 8px;
  border: solid 2px #6f58d6;
  background: none;
  text-align: center;
  cursor: pointer;
  border-radius: 6px;
  font-family: 'Lexend', sans-serif;
  color: #6f58d6;
  margin-bottom: 10px;
}

.btn-logout:hover {
  background: #f0f0f0;
}

.invitation-item {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  margin-top: 6px;
  padding: 6px;
  background-color: #c3cdf7;
  border-radius: 6px;
  font-size: 14px;
  color: black;
}

.invite-actions {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  margin-top: 10px;
}

.invitation-item button {
  margin-left: 6px;
  padding: 4px 6px;
  font-size: 12px;
  border-radius: 10px;
  font-family: 'Lexend', sans-serif;
}

.accept-inv {
  background: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
}

.reject-inv {
  background: #f44336;
  color: white;
  border: none;
  cursor: pointer;
}

.accept-inv:hover {
  background: #45a049;
}

.reject-inv:hover {
  background: #e53935;
}

.collaborators-list {
  margin-top: 2rem;
  padding: 1rem;
  background: #c3cdf7;
  border-radius: 15px;
}

.collaborators-list h3 {
  text-align: center;
}

.collaborator {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
}

.btn-remove-collaborator {
  background: white;
  border: 2px solid #ff4d4d;
  border-radius: 10px;
  padding: 0.5rem 0.5rem;
  cursor: pointer;
  color: #ff4d4d;
}
</style>
