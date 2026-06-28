const statusStyles = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-400',
  'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-400/10 dark:text-blue-400',
  completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-400',
};

const priorityStyles = {
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  medium: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-400',
  high: 'bg-red-100 text-red-700 dark:bg-red-400/10 dark:text-red-400',
};

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const isCompleted = task.status === 'completed';

  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-3 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <button
        type="button"
        onClick={() => onToggleStatus(task)}
        aria-label={isCompleted ? 'Mark as pending' : 'Mark as completed'}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          isCompleted
            ? 'bg-emerald-500 border-emerald-500'
            : 'border-slate-300 dark:border-slate-500 hover:border-accent-500'
        }`}
      >
        {isCompleted && (
          <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={`text-sm font-semibold break-words ${
              isCompleted ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-900 dark:text-white'
            }`}
          >
            {task.title}
          </h3>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusStyles[task.status]}`}>
            {task.status.replace('-', ' ')}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${priorityStyles[task.priority]}`}>
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 break-words">{task.description}</p>
        )}

        {task.dueDate && (
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Due {formatDate(task.dueDate)}</p>
        )}
      </div>

      <div className="flex sm:flex-col gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task._id)}
          className="text-xs font-medium px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}