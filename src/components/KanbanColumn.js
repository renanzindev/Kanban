import React from 'react';
import { Draggable } from 'react-beautiful-dnd';

const KanbanColumn = React.memo(({ title, color, tasks = [], isBacklog, onAddTask = () => {}, isAddDisabled = false }) => {
  // Garante que tasks seja um array válido e filtra itens inválidos
  const validTasks = Array.isArray(tasks) ? tasks.filter(task => task && task.id) : [];
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className={`h-1.5 ${color} rounded-t-xl`} />
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-white px-4 py-3 rounded-t-xl">
        <h2 className="text-slate-800 text-sm font-semibold tracking-wide">{title}</h2>
        {isBacklog && (
          <button
            type="button"
            onClick={onAddTask}
            disabled={isAddDisabled}
            className="inline-flex h-8 items-center justify-center rounded-md bg-slate-900 px-3 text-xs font-medium text-white shadow-sm hover:bg-slate-800 active:scale-95 transition-transform duration-75 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <i className="fa-solid fa-plus mr-1"></i>
            Nova
          </button>
        )}
      </div>
      <div className="kanban-cards flex max-h-[70vh] flex-col gap-3 overflow-y-auto px-4 pb-4">
        {validTasks.map((task, index) => (
          <Draggable key={task.id} draggableId={task.id} index={index}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                className={`kanban-card rounded-lg border border-slate-200 bg-white p-3 shadow-sm ${
                  snapshot.isDragging 
                    ? 'shadow-lg ring-2 ring-slate-300 scale-105' 
                    : 'hover:shadow-md hover:-translate-y-0.5'
                }`}
                style={{
                  ...provided.draggableProps.style,
                  transition: snapshot.isDragging ? 'none' : 'transform 150ms ease-out, box-shadow 150ms ease-out',
                }}
              >
                <h3 className="text-sm font-medium text-slate-900">{task.title}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-500">{task.priority}</p>
              </div>
            )}
          </Draggable>
        ))}
      </div>
    </div>
  );
});

KanbanColumn.displayName = 'KanbanColumn';

export default KanbanColumn;
