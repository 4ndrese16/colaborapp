import { mount, flushPromises } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import DashboardView from '@/views/DashboardView.vue';

// Mocks
const fetchBoardsMock = vi.fn(() => Promise.resolve([]));
const createBoardMock = vi.fn((data) =>
  Promise.resolve({ id: Date.now(), title: data.title })
);

vi.mock('@/api/profile.js', () => ({
  getUserProfile: vi.fn(() =>
    Promise.resolve({ id: 1, name: 'UsuarioPrueba' })
  )
}));

vi.mock('@/api/boards.js', () => ({
  fetchBoards: (...args) => fetchBoardsMock(...args),
  createBoard: (...args) => createBoardMock(...args),
  deleteBoard: vi.fn(() => Promise.resolve({ success: true })),
  getBoard: vi.fn((id) => Promise.resolve({ id, title: 'BoardMock' }))
}));

const mockRouter = { push: vi.fn() };

describe('Prueba de integración: DashboardView', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.setItem('token', 'fake-token');
    fetchBoardsMock.mockResolvedValueOnce([]); // Inicialmente sin proyectos
  });

  it('crea un nuevo board y lo muestra en pantalla', async () => {
    const wrapper = mount(DashboardView, {
      global: {
        mocks: { $router: mockRouter }
      }
    });

    // Abrir modal
    await wrapper.find('button.btn-create').trigger('click');

    // Llenar título
    await wrapper.find('input[placeholder="Título"]').setValue('Proyecto de prueba');

    // Simular que la próxima vez que se llame fetchBoards ya trae el nuevo proyecto
    fetchBoardsMock.mockResolvedValueOnce([
      { id: 1, title: 'Proyecto de prueba' }
    ]);

    // Crear
    await wrapper.find('#create-btn').trigger('click');

    await wrapper.vm.$nextTick(); 

    // Esperar a que createBoard y fetchBoards terminen
    await flushPromises();

    // Verificar
    expect(wrapper.html()).toContain('Proyecto de prueba');
  });
});
