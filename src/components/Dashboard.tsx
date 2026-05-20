import { materias } from '../data/materias'
import { Materia } from '../types'

interface DashboardProps {
  onSeleccionarMateria: (m: Materia) => void
  onAbrirChat: () => void
}

const tipDelDia = {
  titulo: '⏱️ Técnica Pomodoro para el examen',
  texto: 'Estudia 25 min → descansa 5 min → repite 4 veces → descanso largo de 20 min. Tu cerebro retiene mejor en bloques cortos. Empieza con el tema que más te cuesta.'
}

const stats = [
  { icono: '📚', num: '5', label: 'Asignaturas' },
  { icono: '📝', num: '26', label: 'Módulos OA' },
  { icono: '⏰', num: '90 min', label: 'Por prueba' },
  { icono: '🤖', num: '24/7', label: 'Profe IA' },
]

const infoExamen = [
  { icono: '✏️', texto: '25 preguntas por asignatura' },
  { icono: '⏰', texto: '90 minutos por prueba' },
  { icono: '📵', texto: 'Sin celular ni libros' },
  { icono: '🧮', texto: 'Calculadora en Matemática' },
  { icono: '📖', texto: 'Diccionario en Inglés' },
  { icono: '👤', texto: 'Presencial y escrito con lápiz' },
]

export default function Dashboard({ onSeleccionarMateria, onAbrirChat }: DashboardProps) {
  return (
    <div className="space-y-6 pb-6">
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden p-6 pt-8"
        style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(192,38,211,0.25) 50%, rgba(236,72,153,0.2) 100%)',
          border: '1px solid rgba(167,139,250,0.2)'
        }}>
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #c026d3 0%, transparent 70%)' }} />
        <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }} />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #c026d3)' }}>
              🎓
            </div>
            <div>
              <p className="text-purple-300 text-sm font-medium font-display">Examen UCE · MINEDUC Chile</p>
              <h1 className="text-white font-display font-bold text-xl leading-tight">
                Validación de Estudios 1° Medio
              </h1>
            </div>
          </div>
          <h2 className="text-white font-display font-bold text-2xl mb-2">
            ¡Hola, Isidora! 👋
          </h2>
          <p className="text-purple-200 text-sm leading-relaxed">
            Tu plataforma de estudio personalizada para los Exámenes de Validación UCE. Estudia cada módulo, practica y pregúntale al Profe IA cuando tengas dudas.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s, i) => (
          <div key={i} className="glass rounded-2xl p-3 text-center">
            <div className="text-xl mb-1">{s.icono}</div>
            <div className="text-white font-display font-bold text-sm leading-none">{s.num}</div>
            <div className="text-purple-300 text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Info Examen UCE */}
      <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(167,139,250,0.15)' }}>
        <h3 className="text-white font-display font-bold text-base mb-3 flex items-center gap-2">
          <span>📋</span> Reglas del Examen UCE
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {infoExamen.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-purple-200">
              <span className="text-base flex-shrink-0">{item.icono}</span>
              <span>{item.texto}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chat CTA */}
      <button
        onClick={onAbrirChat}
        className="w-full rounded-2xl p-5 text-left transition-all active:scale-[0.98] hover:scale-[1.01] relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 60%, #ec4899 100%)',
          boxShadow: '0 8px 32px rgba(192,38,211,0.35)'
        }}>
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
        <div className="relative flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
            🤖
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-display font-bold text-lg">Pregúntale al Profe IA</h3>
            <p className="text-purple-100 text-sm">Explicaciones, ejercicios y dudas sobre el temario UCE</p>
          </div>
          <div className="text-white text-xl flex-shrink-0">→</div>
        </div>
      </button>

      {/* Materias Grid */}
      <div>
        <h3 className="text-white font-display font-bold text-lg mb-3 flex items-center gap-2">
          <span>📚</span> Asignaturas UCE
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {materias.map((m) => (
            <button
              key={m.id}
              onClick={() => onSeleccionarMateria(m)}
              className={`bg-gradient-to-br ${m.color} rounded-2xl p-4 text-left shadow-lg transition-all active:scale-[0.96] hover:scale-[1.02] hover:shadow-xl group`}
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {m.icono}
              </div>
              <h4 className="text-white font-display font-semibold text-sm leading-tight">
                {m.nombre}
              </h4>
              <p className="text-white/70 text-xs mt-1">
                {m.temas.length} OA evaluados
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Tip del día */}
      <div className="glass rounded-2xl p-5"
        style={{ border: '1px solid rgba(253,224,71,0.2)' }}>
        <h3 className="text-white font-display font-bold text-base mb-2 flex items-center gap-2">
          <span>💡</span> Tip de Estudio para Isidora
        </h3>
        <p className="text-yellow-300 font-semibold text-sm mb-1">{tipDelDia.titulo}</p>
        <p className="text-purple-100 text-sm leading-relaxed">{tipDelDia.texto}</p>
      </div>
    </div>
  )
}
