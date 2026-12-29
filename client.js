window.__ModuleLoader__.load({
  id: 'dshm-custom-bubble',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const SELECTOR = '[data-message-bubble], [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"]'
    const AVATAR_KEY = 'dshm-custom-bubble-avatar'
    const DEFAULT_AVATAR = 'data:image/jpeg;base64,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'
    const CSS = `
/* Customizable glass bubbles */
body [data-message-bubble],
body [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"] {
  position: relative; box-sizing: border-box;
  -webkit-backdrop-filter: blur(2px) saturate(170%) brightness(1.03);
  backdrop-filter: blur(2px) saturate(170%) brightness(1.03);
  overflow-wrap: anywhere;
}
body [data-message-bubble] { padding: 10px 16px; border-radius: 24px 8px 24px 24px; }
body [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"] {
  align-self: flex-start; width: fit-content; max-width: min(calc(100% - 48px), 812px);
  margin-left: 48px; padding: 13px 16px; border-radius: 8px 24px 24px 24px;
}
body [data-chat-flow-kind="user"], body [data-chat-flow-kind="steering"] { box-sizing: border-box; padding-right: 48px; }
body [data-message-bubble]::after,
body [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"]::before {
  content: ""; position: absolute; top: 2px; width: 36px; height: 36px; border-radius: 11px;
  background-position: center; background-size: cover; background-repeat: no-repeat; pointer-events: none;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.16), 0 2px 8px rgba(0,0,0,.22);
}
body [data-message-bubble]::after { left: calc(100% + 12px); background-color: #000; }
body [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"]::before {
  left: -48px; background-color: #111; background-image: var(--dshm-avatar, url("${DEFAULT_AVATAR}"));
}
body[data-ds-dark-theme] [data-message-bubble] {
  background-color: rgba(88,140,255,.16)!important; border: 1px solid rgba(255,255,255,calc(.12 + .18 * var(--dshm-rim,.5)))!important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,calc(.25 + .45 * var(--dshm-rim,.5))), inset 0 -1px 0 rgba(255,255,255,.05), 0 10px 28px rgba(0,0,0,.24)!important;
}
body[data-ds-dark-theme] [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"] {
  background-color: rgba(255,255,255,.04)!important; border: 1px solid rgba(255,255,255,calc(.08 + .14 * var(--dshm-rim,.5)))!important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,calc(.18 + .36 * var(--dshm-rim,.5))), inset 0 -1px 0 rgba(255,255,255,.04), 0 10px 28px rgba(0,0,0,.18)!important;
}
body:not([data-ds-dark-theme]) [data-message-bubble] {
  background-color: rgba(214,228,255,.58)!important; border: 1px solid rgba(255,255,255,calc(.60 + .38 * var(--dshm-rim,.5)))!important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,calc(.65 + .35 * var(--dshm-rim,.5))), inset 0 -1px 0 rgba(255,255,255,.35), 0 8px 22px rgba(30,50,90,.12)!important;
}
body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"] {
  background-color: rgba(255,255,255,.30)!important; border: 1px solid rgba(255,255,255,calc(.45 + .35 * var(--dshm-rim,.5)))!important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,calc(.50 + .40 * var(--dshm-rim,.5))), inset 0 -1px 0 rgba(255,255,255,.30), 0 8px 22px rgba(30,50,90,.08)!important;
}
`
    function BubbleStyle() {
      React.useEffect(() => {
        let raf = 0
        const update = () => {
          raf = 0
          const vh = window.innerHeight || 1
          for (const el of document.querySelectorAll(SELECTOR)) {
            const rect = el.getBoundingClientRect()
            if (!rect.width || !rect.height) continue
            const t = Math.min(1, Math.max(0, (rect.top + rect.height / 2) / vh))
            const near = 1 - Math.min(1, Math.abs(t - .45) * 1.5)
            el.style.setProperty('--dshm-rim', (0.15 + .85 * near).toFixed(2))
          }
        }
        const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }
        schedule()
        document.addEventListener('scroll', schedule, true)
        window.addEventListener('resize', schedule)
        const observer = new MutationObserver(schedule)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
          if (raf) cancelAnimationFrame(raf)
          document.removeEventListener('scroll', schedule, true)
          window.removeEventListener('resize', schedule)
          observer.disconnect()
        }
      }, [])
      React.useEffect(() => {
        const apply = () => {
          const custom = localStorage.getItem(AVATAR_KEY)
          for (const el of document.querySelectorAll('[data-chat-flow-kind="assistant-step"][data-chat-group-part="response"]')) {
            if (custom) el.style.setProperty('--dshm-avatar', `url("${custom}")`)
            else el.style.removeProperty('--dshm-avatar')
          }
        }
        apply()
        const o = new MutationObserver(apply)
        o.observe(document.body, { childList: true, subtree: true })
        window.addEventListener('storage', apply)
        return () => { o.disconnect(); window.removeEventListener('storage', apply) }
      }, [])
      return h('style', { 'data-plugin': 'dshm-custom-bubble' }, CSS)
    }
    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'dshm-custom-bubble', order: 90,
        }, BubbleStyle)), 'dshm-custom-bubble: overlay')
      },
    }
  },
})
