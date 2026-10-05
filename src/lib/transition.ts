// Bridge between the router and the PageTransition component, which registers
// its two animations here once mounted.
interface Handlers {
  cover: (label: string) => Promise<void>
  reveal: () => Promise<void>
}

let handlers: Handlers | null = null

export const registerTransition = (value: Handlers | null) => (handlers = value)
export const coverPage = (label: string) => handlers?.cover(label) ?? Promise.resolve()
export const revealPage = () => handlers?.reveal() ?? Promise.resolve()
