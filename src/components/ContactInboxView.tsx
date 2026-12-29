import {
  ArrowLeft,
  Check,
  Download,
  Inbox,
  Mail,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CONTACTS_UPDATED_EVENT,
  ContactMessage,
  clearContactMessages,
  deleteContactMessage,
  loadContactMessages,
  toggleContactMessageRead,
} from '../utils/contactMessages';

interface ContactInboxViewProps {
  onBackToLanding: () => void;
}

export function ContactInboxView({ onBackToLanding }: ContactInboxViewProps) {
  const [messages, setMessages] = useState<ContactMessage[]>(() => loadContactMessages());
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const sync = () => setMessages(loadContactMessages());
    window.addEventListener(CONTACTS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CONTACTS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const unreadCount = messages.filter((m) => !m.read).length;
  const visibleMessages =
    filter === 'unread' ? messages.filter((m) => !m.read) : messages;

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(messages, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `black-rooster-contacto-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToLanding}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Salir al inicio
        </button>

        <span className="font-mono text-xs text-slate-500">/preguntasdecontacto</span>
      </div>

      {/* Header */}
      <section className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden">
        <div
          className="h-[3px] w-full bg-gradient-to-r from-[#EF4444] via-[#F59E0B] to-[#3B82F6]"
          aria-hidden="true"
        />
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              Acceso directo oculto · Black Rooster
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bandeja de Contacto
            </h1>
            <p className="text-xs text-slate-400 tabular-nums">
              {messages.length} mensajes guardados · {unreadCount} sin leer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {messages.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-[#151B28] border border-white/[0.1] hover:bg-[#1D2433] rounded-xl transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exportar JSON
                </button>
                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FCA5A5] bg-[#EF4444]/15 border border-[#EF4444]/30 hover:bg-[#EF4444]/25 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Vaciar
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMessages(clearContactMessages());
                        setConfirmClear(false);
                      }}
                      className="px-3 py-2 text-xs font-bold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
                    >
                      Confirmar borrado
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-3 py-2 text-xs font-semibold text-slate-300 bg-[#151B28] hover:bg-[#1D2433] rounded-xl transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      {messages.length > 0 && (
        <div className="flex items-center gap-1 p-1 bg-[#0F131C] border border-white/[0.08] rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors tabular-nums ${
              filter === 'all' ? 'bg-[#EF4444] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Todos ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors tabular-nums ${
              filter === 'unread' ? 'bg-[#EF4444] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sin leer ({unreadCount})
          </button>
        </div>
      )}

      {/* Messages List */}
      {visibleMessages.length === 0 ? (
        <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#151B28] border border-white/[0.08] flex items-center justify-center mx-auto text-slate-400">
            <Inbox className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-white">
            {messages.length === 0 ? 'Todavía no hay mensajes' : 'No hay mensajes sin leer'}
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {messages.length === 0
              ? 'Cuando alguien envíe un mensaje desde el formulario de Contacto en este navegador, aparecerá guardado aquí automáticamente.'
              : 'Cambia el filtro a "Todos" para revisar los mensajes ya leídos.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleMessages.map((item) => (
            <article
              key={item.id}
              className={`rounded-2xl border p-5 sm:p-6 space-y-3 transition-colors ${
                item.read
                  ? 'bg-[#0C1018] border-white/[0.06] opacity-80'
                  : 'bg-[#0F131C] border-white/[0.12]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#F59E0B]">{item.topic}</span>
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {new Date(item.createdAtIso).toLocaleString('es-MX', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    {!item.read && (
                      <span className="text-[#34D399] font-semibold">· Nuevo</span>
                    )}
                  </div>
                  <p className="font-display text-base font-bold text-white">
                    {item.name}{' '}
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-normal text-slate-400 ml-1">
                      <Mail className="w-3 h-3" />
                      {item.email}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMessages(toggleContactMessageRead(item.id))}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      item.read
                        ? 'bg-[#151B28] border-white/[0.08] text-slate-300 hover:text-white'
                        : 'bg-[#10B981]/15 border-[#10B981]/35 text-[#34D399] hover:bg-[#10B981]/25'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {item.read ? 'Marcar sin leer' : 'Marcar leído'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMessages(deleteContactMessage(item.id))}
                    aria-label="Eliminar mensaje"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#F87171] hover:bg-[#EF4444]/15 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line pt-2 border-t border-white/[0.07]">
                {item.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
