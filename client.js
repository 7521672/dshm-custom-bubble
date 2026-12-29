window.__ModuleLoader__.load({
  id: 'dshm-custom-bubble',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const SELECTOR = '[data-message-bubble], [data-chat-flow-kind="assistant-step"][data-chat-group-part="response"]'
    const AVATAR_KEY = 'dshm-custom-bubble-avatar'
    const DEFAULT_AVATAR = 'dshm-custom-bubble://default'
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
