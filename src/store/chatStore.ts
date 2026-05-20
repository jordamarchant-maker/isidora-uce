import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Mensaje } from '../types'

interface ChatState {
  mensajes: Mensaje[]
  isTyping: boolean
  materiaContexto: string | null
  queryCount: number
  addMensaje: (msg: Omit<Mensaje, 'id' | 'timestamp'>) => void
  setTyping: (v: boolean) => void
  setMateriaContexto: (id: string | null) => void
  clearHistory: () => void
  incrementQueryCount: () => void
}

const BIENVENIDA: Mensaje = {
  id: 'welcome',
  rol: 'ia',
  contenido: '¡Hola, **Isidora**! 🌟 Soy **Sofía**, tu tutora IA especializada en los Exámenes UCE del Ministerio de Educación.\n\nEstoy aquí para ayudarte a prepararte con el temario oficial de 1° Medio:\n📖 Lengua y Literatura · 🔢 Matemática · 🔬 Ciencias Naturales · 🌎 Historia y Geografía · 🗣️ Inglés\n\nCada prueba tiene **25 preguntas** y dura **90 minutos**. ¡Juntas vamos a llegar preparadas! 💪\n\n¿Quieres que empecemos por alguna asignatura en particular? 😊',
  timestamp: Date.now()
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      mensajes: [BIENVENIDA],
      isTyping: false,
      materiaContexto: null,
      queryCount: 0,
      setTyping: (v) => set({ isTyping: v }),
      setMateriaContexto: (id) => set({ materiaContexto: id }),
      addMensaje: (msg) =>
        set((state) => ({
          mensajes: [
            ...state.mensajes,
            { ...msg, id: Math.random().toString(36).slice(2, 10), timestamp: Date.now() }
          ]
        })),
      incrementQueryCount: () =>
        set((state) => ({ queryCount: state.queryCount + 1 })),
      clearHistory: () => set({ mensajes: [BIENVENIDA], materiaContexto: null })
    }),
    {
      name: 'profe-ia-isidora-uce-storage',
      partialize: (state) => ({ queryCount: state.queryCount })
    }
  )
)
