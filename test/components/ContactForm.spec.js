import { describe, it, expect, vi, afterEach } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import ContactForm from '~/components/ContactForm.vue'

const { navigateToMock } = vi.hoisted(() => ({ navigateToMock: vi.fn() }))
mockNuxtImport('navigateTo', () => navigateToMock)

async function fillAndSubmit(wrapper) {
  await wrapper.find('[data-cy=ContactName]').setValue('Ada')
  await wrapper.find('[data-cy=ContactEmail]').setValue('ada@example.com')
  await wrapper.find('[data-cy=ContactMessage]').setValue('Hello, this is a test.')
  await wrapper.find('form').trigger('submit')
  await new Promise(resolve => setTimeout(resolve))
}

describe('ContactForm component', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    navigateToMock.mockReset()
  })

  it('is set up as a Netlify form that works without JS', async () => {
    const wrapper = await mountSuspended(ContactForm)
    const form = wrapper.find('form')

    expect(form.attributes('name')).toBe('contact')
    expect(form.attributes('method')).toBe('POST')
    expect(form.attributes('data-netlify')).toBe('true')
    expect(form.attributes('netlify-honeypot')).toBe('bot-field')
    expect(form.attributes('action')).toBe('/contact/thanks/')
    expect(wrapper.find('input[name=form-name]').element.value).toBe('contact')
    expect(wrapper.find('input[name=bot-field]').exists()).toBe(true)
  })

  it('requires all fields and limits their length', async () => {
    const wrapper = await mountSuspended(ContactForm)

    for (const field of ['ContactName', 'ContactEmail', 'ContactMessage']) {
      const el = wrapper.find(`[data-cy=${field}]`)
      expect(el.attributes('required')).toBeDefined()
      expect(el.attributes('maxlength')).toBeDefined()
    }
    expect(wrapper.find('[data-cy=ContactEmail]').attributes('type')).toBe('email')
  })

  it('starts without errors and has an error text ready for each field', async () => {
    const wrapper = await mountSuspended(ContactForm)

    for (const field of ['ContactName', 'ContactEmail', 'ContactMessage']) {
      const el = wrapper.find(`[data-cy=${field}]`)
      const errorId = el.attributes('data-error')

      expect(el.attributes('aria-invalid')).toBe('false')
      // Only linked while the error is shown, otherwise it would be read on load
      expect(el.attributes('aria-describedby')).toBeUndefined()
      expect(wrapper.find(`#${errorId}`).text()).not.toBe('')
    }
  })

  it('posts URL-encoded data and navigates to the thank-you page', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const wrapper = await mountSuspended(ContactForm)

    await fillAndSubmit(wrapper)

    expect(fetchMock).toHaveBeenCalledOnce()
    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe('/')
    expect(options.headers['Content-Type']).toBe('application/x-www-form-urlencoded')
    const body = new URLSearchParams(options.body)
    expect(body.get('form-name')).toBe('contact')
    expect(body.get('email')).toBe('ada@example.com')
    expect(navigateToMock).toHaveBeenCalledWith('/contact/thanks/')
  })

  it('shows an error with an email fallback when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    const wrapper = await mountSuspended(ContactForm)

    await fillAndSubmit(wrapper)

    expect(wrapper.find('[data-cy=ContactError]').exists()).toBe(true)
    expect(navigateToMock).not.toHaveBeenCalled()
  })
})
