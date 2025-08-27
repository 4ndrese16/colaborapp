import { mount } from '@vue/test-utils'
import LoginView from '@/views/LoginView.vue'
import { vi, describe, it, expect } from 'vitest'

vi.mock('@/api/auth.js', () => ({
  loginUser: vi.fn().mockResolvedValue({ token: 'abc' })
}))

describe('LoginView', () => {
  it('llama a loginUser y redirige si es exitoso', async () => {
    const wrapper = mount(LoginView, {
      global: {
        mocks: {
          $router: { push: vi.fn() }
        }
      }
    })

    await wrapper.setData({ email: 'a@b.com', password: '123' })
    await wrapper.vm.login()

    expect(localStorage.getItem('token')).toBe('abc')
    expect(wrapper.vm.$router.push).toHaveBeenCalledWith('/dashboard')
  })
})