import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'


import DashboardView from '@/views/DashboardView.vue'

// Mock de funciones de API
vi.mock('@/api/profile', () => ({
  getUserProfile: vi.fn()
}))

vi.mock('@/api/boards', () => ({
  fetchBoards: vi.fn(),
  createBoard: vi.fn(),
  deleteBoard: vi.fn()
}))

import { getUserProfile } from '@/api/profile'
import { fetchBoards, createBoard, deleteBoard } from '@/api/boards'

describe('DashboardView.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.setItem('token', 'fake-token')
  })

  it('muestra mensaje cuando no hay proyectos', async () => {
    getUserProfile.mockResolvedValue({ username: 'Andrés' })
    fetchBoards.mockResolvedValue([])

    const wrapper = mount(DashboardView)
    await flushPromises()

    expect(wrapper.text()).toContain('No hay proyectos creados todavía.')
  })

  it('carga y muestra proyectos al montar', async () => {
    getUserProfile.mockResolvedValue({ username: 'Andrés' })
    fetchBoards.mockResolvedValue([
      { id: 1, title: 'Proyecto 1' },
      { id: 2, title: 'Proyecto 2' }
    ])

    const wrapper = mount(DashboardView)
    await flushPromises()

    expect(wrapper.findAll('.project-card')).toHaveLength(2)
    expect(wrapper.text()).toContain('Proyecto 1')
    expect(wrapper.text()).toContain('Proyecto 2')
  })

  it('crea un nuevo proyecto y lo agrega a la lista', async () => {
    getUserProfile.mockResolvedValue({ username: 'Andrés' })
    fetchBoards.mockResolvedValue([])
    createBoard.mockResolvedValue({ id: 3, title: 'Nuevo Proyecto' })

    const wrapper = mount(DashboardView)
    await flushPromises()

    wrapper.vm.showModal = true
    wrapper.vm.newTitle = 'Nuevo Proyecto'
    wrapper.vm.newDescription = 'Descripción'
    wrapper.vm.newDeadline = '2025-12-31'

    await wrapper.vm.submitProject()
    expect(wrapper.vm.boards).toHaveLength(1)
    expect(wrapper.vm.boards[0].title).toBe('Nuevo Proyecto')
  })

  it('elimina un proyecto de la lista', async () => {
    getUserProfile.mockResolvedValue({ username: 'Andrés' })
    fetchBoards.mockResolvedValue([{ id: 1, title: 'Proyecto 1' }])
    deleteBoard.mockResolvedValue({ success: true })

    vi.spyOn(window, 'confirm').mockReturnValue(true)

    const wrapper = mount(DashboardView)
    await flushPromises()

    await wrapper.vm.deleteProject(1)
    expect(wrapper.vm.boards).toHaveLength(0)
  })
})
