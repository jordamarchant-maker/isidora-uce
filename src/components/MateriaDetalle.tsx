import { useState } from 'react'
import { Materia } from '../types'

interface Props {
  materia: Materia
  onVolver: () => void
  onAbrirChat: (contexto: string) => void
}

function renderContent(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#fbbf24">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em style="color:#86efac">$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(124,58,237,0.35);padding:1px 6px;border-radius:4px;font-family:monospace;font-size:0.85em">$1</code>')
    .replace(/\n\n/g, '</p><p style="margin-top:0.8rem">')
    .replace(/\n/g, '<br/>')
}

export default function MateriaDetalle({ materia, onVolver, onAbrirChat }: Props) {
  const [moduloAbierto, setModuloAbierto] = useState<number | null>(0)

  const toggleModulo = (i: number) => {
    setModuloAbierto(prev => prev === i ? null : i)
  }

  return (
    <div className="space-y-4 pb-6">
      {/* Header */}
      <div className={`bg-gradient-to-br ${materia.color} rounded-3xl p-6 shadow-xl relative overflow-hidden`}>
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10 blur-xl" />
        <button
          onClick={onVolver}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-5 text-sm transition-colors"
        >
          ← Volver
        </button>
        <div className="relative flex items-center gap-4">
          <div className="text-5xl">{materia.icono}</div>
          <div>
            <h2 className="text-white font-display font-bold text-xl leading-tight">{materia.nombre}</h2>
            <p className="text-white/80 text-xs mt-1 leading-relaxed">{materia.descripcion}</p>
          </div>
        </div>
      </div>

      {/* Ask IA */}
      <button
        onClick={() => onAbrirChat(materia.nombre)}
        className="w-full rounded-2xl p-4 flex items-center gap-3 transition-all active:scale-[0.97] text-left"
        style={{
          background: 'linear-gradient(135deg, #7c3aed, #c026d3)',
          boxShadow: '0 6px 24px rgba(192,38,211,0.3)'
        }}
      >
        <span className="text-2xl">🤖</span>
        <div className="flex-1">
          <span className="text-white font-display font-bold block">¿Tienes dudas, Isidora?</span>
          <span className="text-purple-200 text-sm">Pregúntale a Sofía sobre {materia.nombre}</span>
        </div>
        <span className="text-white text-xl">→</span>
      </button>

      {/* OA evaluados */}
      <div className="glass rounded-2xl p-4">
        <h3 className="text-white font-display font-bold text-sm mb-3 flex items-center gap-2">
          <span>🎯</span> OA Evaluados en el examen
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {materia.temas.map((t, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-full text-purple-200"
              style={{ background: 'rgba(124,58,237,0.25)', border: '1px solid rgba(167,139,250,0.2)' }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Módulos */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-white font-display font-bold text-base mb-4 flex items-center gap-2">
          <span>📘</span> Módulos de Estudio
        </h3>
        <p className="text-purple-300 text-xs mb-4">
          Haz clic en cada módulo para leer el contenido completo del temario UCE.
        </p>
        <div className="space-y-2">
          {materia.modulos.map((mod, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Header del módulo */}
              <button
                onClick={() => toggleModulo(i)}
                className="w-full flex items-center gap-3 p-3 text-left transition-colors hover:bg-white/10"
                style={{ background: moduloAbierto === i ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)' }}
              >
                <span className={`w-7 h-7 bg-gradient-to-br ${materia.color} rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {i + 1}
                </span>
                <span className="text-purple-100 text-sm font-medium flex-1 text-left">{mod.titulo}</span>
                <span className="text-purple-400 text-xs transition-transform duration-200"
                  style={{ transform: moduloAbierto === i ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  ▼
                </span>
              </button>

              {/* Contenido expandible */}
              {moduloAbierto === i && (
                <div className="px-4 pb-4 pt-3" style={{ background: 'rgba(124,58,237,0.06)' }}>
                  {/* Contenido principal */}
                  <div
                    className="text-purple-100 text-sm leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: '<p>' + renderContent(mod.contenido) + '</p>' }}
                  />

                  {/* Subtemas */}
                  <div className="mb-3">
                    <p className="text-purple-400 text-xs font-semibold uppercase tracking-wide mb-2">
                      📌 Subtemas de este módulo
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {mod.subtemas.map((sub, j) => (
                        <span key={j} className="text-xs px-2.5 py-1 rounded-full text-purple-200"
                          style={{
                            background: 'rgba(124,58,237,0.25)',
                            border: '1px solid rgba(167,139,250,0.2)'
                          }}>
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Chat */}
                  <button
                    onClick={() => onAbrirChat(`${materia.nombre} – ${mod.titulo}`)}
                    className="w-full mt-2 text-xs px-3 py-2.5 rounded-xl text-fuchsia-300 hover:text-white transition-all flex items-center justify-center gap-2 font-medium"
                    style={{
                      background: 'rgba(192,38,211,0.15)',
                      border: '1px solid rgba(192,38,211,0.3)'
                    }}
                  >
                    <span>🤖</span>
                    <span>Preguntarle a Sofía sobre este módulo</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(251,191,36,0.2)' }}>
        <h3 className="text-white font-display font-bold text-sm mb-3 flex items-center gap-2">
          <span>💡</span> Tips para esta asignatura
        </h3>
        <ul className="space-y-2">
          {materia.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-purple-200">
              <span className="text-yellow-400 flex-shrink-0 mt-0.5">→</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recursos */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-white font-display font-bold text-base mb-3 flex items-center gap-2">
          <span>🔗</span> Recursos de Estudio
        </h3>
        <div className="space-y-2">
          {materia.recursos.map((r, i) => (
            <a
              key={i}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-white/10 active:scale-[0.98]"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-2xl">{r.icono}</span>
              <div className="flex-1 min-w-0">
                <div className="text-white font-medium text-sm">{r.nombre}</div>
                <div className="text-purple-400 text-xs">{r.desc}</div>
              </div>
              <span className="text-purple-400 text-xs">↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
