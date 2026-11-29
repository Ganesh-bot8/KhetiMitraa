import { useState } from 'react';
import { CalendarDays, Plus, CheckCircle2, Circle, AlertCircle, X } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';

export default function CalendarScreen() {
  const { t, tasks, addTask, toggleTask } = useApp();
  const c = t.calendar;
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  const todayIso = new Date().toISOString().slice(0, 10);

  const sorted = [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return a.date.localeCompare(b.date);
  });

  const dueCount = tasks.filter((tk) => !tk.done && tk.date <= todayIso).length;

  const submit = () => {
    if (!title.trim() || !date) return;
    addTask(title.trim(), date);
    setTitle('');
    setDate('');
    setShowForm(false);
  };

  const fmt = (iso: string) => {
    const d = new Date(iso + 'T00:00:00');
    return `${c.weekDays[d.getDay()]}, ${d.getDate()} ${c.monthNames[d.getMonth()]}`;
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={c.title} subtitle={c.subtitle}>
        <button
          onClick={() => setShowForm(true)}
          aria-label={c.addReminder}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition"
        >
          <Plus className="w-6 h-6" />
        </button>
      </ScreenHeader>

      <main className="px-5 py-6 pb-24 max-w-lg mx-auto space-y-3">
        <div className="bg-forest-800 text-white rounded-2xl p-4 flex items-center gap-3 shadow-card">
          <CalendarDays className="w-8 h-8 text-leaf-300" />
          <div>
            <p className="text-xs text-forest-100">{c.todayLabel}</p>
            <p className="font-bold">
              {new Date().getDate()} {c.monthNames[new Date().getMonth()]} {new Date().getFullYear()}
            </p>
            {dueCount > 0 && (
              <p className="text-xs text-leaf-300 font-semibold mt-0.5">
                {dueCount} {c.taskDue}
              </p>
            )}
          </div>
        </div>

        {sorted.map((task) => {
          const overdue = !task.done && task.date < todayIso;
          return (
            <button
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`w-full text-left rounded-2xl p-4 flex items-start gap-3 shadow-sm border transition active:scale-[0.99] ${
                task.done
                  ? 'bg-forest-50 border-forest-100 opacity-70'
                  : overdue
                    ? 'bg-red-50 border-red-200'
                    : 'bg-white border-forest-100 hover:border-forest-300'
              }`}
            >
              {task.done ? (
                <CheckCircle2 className="w-6 h-6 text-leaf-600 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-6 h-6 text-forest-300 shrink-0 mt-0.5" />
              )}
              <span className="flex-1 min-w-0">
                <span
                  className={`block font-semibold text-forest-900 leading-snug ${
                    task.done ? 'line-through text-forest-600' : ''
                  }`}
                >
                  {task.title}
                </span>
                <span className="block text-xs text-forest-600 mt-1">
                  {fmt(task.date)}
                  {overdue && (
                    <span className="text-red-700 font-bold flex items-center gap-1 mt-0.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {c.overdue}
                    </span>
                  )}
                  {task.done && <span className="text-leaf-700 font-bold"> · {c.done}</span>}
                </span>
              </span>
            </button>
          );
        })}
      </main>

      {showForm && (
        <div className="fixed inset-0 z-40 bg-black/40 flex items-end" onClick={() => setShowForm(false)}>
          <div
            className="bg-white w-full rounded-t-3xl p-6 pb-10 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg text-forest-900">{c.addReminder}</h2>
              <button
                onClick={() => setShowForm(false)}
                aria-label="Close"
                className="p-2 rounded-full bg-forest-50 hover:bg-forest-100"
              >
                <X className="w-5 h-5 text-forest-700" />
              </button>
            </div>
            <label className="block text-sm font-semibold text-forest-900 mb-1.5">{c.reminderTitle}</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-base px-4 py-3.5 rounded-xl border-2 border-forest-200 focus:border-forest-600 focus:outline-none mb-4"
            />
            <label className="block text-sm font-semibold text-forest-900 mb-1.5">{c.reminderDate}</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full text-base px-4 py-3.5 rounded-xl border-2 border-forest-200 focus:border-forest-600 focus:outline-none mb-6"
            />
            <button
              onClick={submit}
              disabled={!title.trim() || !date}
              className="w-full bg-forest-800 hover:bg-forest-700 disabled:opacity-40 text-white font-bold text-base py-4 rounded-2xl shadow-soft active:scale-[0.98] transition"
            >
              {c.addBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
