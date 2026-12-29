import { ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { addContactMessage } from '../utils/contactMessages';
import { MascotKiko } from './MascotKiko';

interface ContactViewProps {
  onBackToLanding: () => void;
}

const CONTACT_TOPICS = [
  'Sugerir nueva pregunta de examen',
  'Reportar error en una respuesta',
  'Consulta sobre el temario GCP',
  'Otro comentario',
] as const;

export function ContactView({ onBackToLanding }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    addContactMessage({ name, email, topic, message });
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setTopic(CONTACT_TOPICS[0]);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={onBackToLanding}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Form */}
        <section className="lg:col-span-8 bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden">
          <div
            className="h-[3px] w-full bg-gradient-to-r from-[#EF4444] via-[#F59E0B] to-[#3B82F6]"
            aria-hidden="true"
          />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
                Contacto · Black Rooster
              </p>
              <h1 className="font-display text-3xl font-extrabold text-white tracking-tight">
                ¿Tienes dudas o quieres aportar preguntas?
              </h1>
              <p className="text-sm text-slate-400 leading-relaxed">
                Escríbenos para reportar correcciones en el banco de 200 preguntas, sugerir nuevos ejercicios de examen real o consultar sobre las unidades de Google Cloud Platform.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-[#10B981]/12 border border-[#10B981]/35 space-y-4 animate-gentle-pop">
                <div className="flex items-center gap-2.5 text-[#34D399] font-display font-bold text-lg">
                  <CheckCircle2 className="w-5 h-5" />
                  Mensaje registrado correctamente
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Gracias, <strong className="text-white">{name}</strong>. Recibimos tu mensaje sobre{' '}
                  <span className="text-[#FBBF24]">{topic}</span>. Puedes seguir repasando mientras tanto o enviar otro comentario.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                  <button
                    type="button"
                    onClick={onBackToLanding}
                    className="px-4 py-2 text-sm font-semibold text-slate-200 bg-[#151B28] border border-white/[0.1] hover:bg-[#1D2433] rounded-xl transition-colors"
                  >
                    Volver a las unidades
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-300">Nombre</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre completo"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#121723] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444] transition-colors"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-300">Correo electrónico</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#121723] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444] transition-colors"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-300">Motivo</span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#121723] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-[#EF4444] transition-colors"
                  >
                    {CONTACT_TOPICS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0F131C] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-300">Mensaje</span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Indica la unidad, número de pregunta o tu consulta..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#121723] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#EF4444] transition-colors resize-y"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Right: Black Rooster Info Card */}
        <aside className="lg:col-span-4 bg-[#0F131C] rounded-2xl border border-white/[0.09] p-6 space-y-5">
          <div className="flex flex-col items-center text-center gap-4">
            <MascotKiko mood="hero" unitId="unit-2" size="lg" />
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-white">
                Black <span className="text-[#EF4444]">Rooster</span>
              </h2>
              <p className="text-xs text-slate-400">
                Plataforma de entrenamiento para exámenes de Aplicaciones en la Nube de Google Cloud Platform.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] space-y-3 text-xs text-slate-300">
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Correo de soporte</p>
                <p className="text-slate-400 font-mono mt-0.5">soporte@blackrooster.cloud</p>
              </div>
            </div>
            <p className="text-slate-500 leading-relaxed pt-2 border-t border-white/[0.06]">
              Todo tu progreso y tus puntuaciones se guardan de forma privada en tu navegador, sin cuentas obligatorias.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
