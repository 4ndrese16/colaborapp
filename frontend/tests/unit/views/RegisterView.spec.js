import { mount } from '@vue/test-utils'
import RegisterView from '@/views/RegisterView.vue'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'


vi.mock('axios')

describe('RegisterView', () => {
  let wrapper
  let pushMock

  beforeEach(() => {
    pushMock = vi.fn()


    wrapper = mount(RegisterView, {
      global: {
        mocks: {
          $router: { push: pushMock }
        }
      }
    })
  })

  it('envía los datos del formulario y redirige al login en éxito', async () => {
    axios.post.mockResolvedValueOnce({ data: { message: 'Usuario creado' } })

    await wrapper.find('input[type="text"]').setValue('Andrés')
    await wrapper.find('input[type="email"]').setValue('andres@email.com')
    await wrapper.find('input[type="password"]').setValue('123456')

    await wrapper.find('form').trigger('submit.prevent')

    expect(axios.post).toHaveBeenCalledWith('http://localhost:3000/api/auth/register', {
      name: 'Andrés',
      email: 'andres@email.com',
      password: '123456'
    })

    expect(pushMock).toHaveBeenCalledWith('/login')
  })

  it('muestra error si la API falla', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    axios.post.mockRejectedValueOnce(new Error('Falló el registro'))

    await wrapper.find('input[type="text"]').setValue('Andrés')
    await wrapper.find('input[type="email"]').setValue('fail@email.com')
    await wrapper.find('input[type="password"]').setValue('123456')

    await wrapper.find('form').trigger('submit.prevent')

    expect(axios.post).toHaveBeenCalled()
    expect(consoleErrorSpy).toHaveBeenCalled()
    consoleErrorSpy.mockRestore()
  })
})