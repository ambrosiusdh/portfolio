import { afterEach, expect, test, vi } from 'vitest'
import { createApp, h, type App, type VNode } from 'vue'
import BaseButton from '../../src/components/common/BaseButton.vue'
import BaseCard from '../../src/components/common/BaseCard.vue'
import BaseTag from '../../src/components/common/BaseTag.vue'

let app: App | undefined

function mount(render: () => VNode) {
  const container = document.createElement('div')
  app = createApp({ render })
  app.mount(container)
  return container
}

afterEach(() => {
  app?.unmount()
  app = undefined
})

test('renders a native button with a safe default type and forwards clicks', () => {
  const onClick = vi.fn()
  const container = mount(() =>
    h(BaseButton, { onClick }, { default: () => 'Show example' }),
  )

  const button = container.querySelector('button')
  expect(button).toMatchObject({ type: 'button', disabled: false })
  expect(button?.textContent).toBe('Show example')
  button?.click()
  expect(onClick).toHaveBeenCalledOnce()
})

test('uses native disabled behavior with an explicit button type', () => {
  const onClick = vi.fn()
  const container = mount(() =>
    h(
      BaseButton,
      { type: 'submit', variant: 'secondary', disabled: true, onClick },
      { default: () => 'Submit' },
    ),
  )

  const button = container.querySelector('button')
  expect(button).toMatchObject({ type: 'submit', disabled: true })
  expect(button?.classList.contains('button--secondary')).toBe(true)
  button?.click()
  expect(onClick).not.toHaveBeenCalled()
})

test('keeps slotted markup and passes attributes to the card container', () => {
  const container = mount(() =>
    h(
      BaseCard,
      { id: 'project-summary' },
      { default: () => h('h2', 'Project summary') },
    ),
  )

  expect(container.querySelector('#project-summary > h2')?.textContent).toBe(
    'Project summary',
  )
})

test('renders neutral and accent tags as inline text', () => {
  const container = mount(() =>
    h('div', [
      h(BaseTag, null, { default: () => 'Java' }),
      h(BaseTag, { tone: 'accent' }, { default: () => 'Featured' }),
    ]),
  )

  expect(container.querySelector('span.tag--neutral')?.textContent).toBe('Java')
  expect(container.querySelector('span.tag--accent')?.textContent).toBe(
    'Featured',
  )
})
