import React, { useState, useCallback, useEffect } from 'react';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import KanbanColumn from './KanbanColumn';

const initialData = {
  columns: {
    backlog: {
      id: 'backlog',
      title: 'Backlog',
      color: 'bg-blue-500',
      tasks: [
        { id: 'task-1', title: 'Revisar documento do projeto', priority: 'Alta' },
        { id: 'task-2', title: 'Criar wireframes', priority: 'Média' },
      ],
    },
    frontend: {
      id: 'frontend',
      title: 'Em Front-End',
      color: 'bg-yellow-500',
      tasks: [],
    },
    backend: {
      id: 'backend',
      title: 'Em Back-End',
      color: 'bg-orange-500',
      tasks: [],
    },
    testing: {
      id: 'testing',
      title: 'Em Teste',
      color: 'bg-indigo-500',
      tasks: [],
    },
    done: {
      id: 'done',
      title: 'Finalizado/Aprovado',
      color: 'bg-green-500',
      tasks: [],
    },
  },
};

const PRIORITY_OPTIONS = ['Alta', 'Média', 'Baixa'];
const STORAGE_KEY = 'kanban-board-data-v1';

const KanbanBoard = () => {
  const [data, setData] = useState(() => {
    if (typeof window === 'undefined') return initialData;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return initialData;
      const parsed = JSON.parse(stored);
      if (!parsed || typeof parsed !== 'object' || !parsed.columns) return initialData;
      return {
        ...initialData,
        ...parsed,
        columns: {
          ...initialData.columns,
          ...parsed.columns,
        },
      };
    } catch (error) {
      console.warn('Falha ao restaurar dados do Kanban:', error);
      return initialData;
    }
  });
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState(PRIORITY_OPTIONS[1]);
  const [addTaskError, setAddTaskError] = useState('');

  // Função para mover os cartões - otimizada com useCallback
  const onDragEnd = useCallback((result) => {
    const { source, destination } = result;

    if (!destination) return;

    // Evita re-render se não houve mudança real
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    setData((prevData) => {
      // Mesma coluna
      if (source.droppableId === destination.droppableId) {
        const column = prevData.columns[source.droppableId];
        if (!column || !Array.isArray(column.tasks)) return prevData;
        const tasks = [...column.tasks.filter(t => t && t.id)];
        if (source.index >= tasks.length || destination.index > tasks.length) return prevData;
        const [removed] = tasks.splice(source.index, 1);
        if (!removed) return prevData;
        tasks.splice(destination.index, 0, removed);

        return {
          ...prevData,
          columns: {
            ...prevData.columns,
            [source.droppableId]: {
              ...column,
              tasks,
            },
          },
        };
      } else {
        // Coluna diferente
        const sourceColumn = prevData.columns[source.droppableId];
        const destColumn = prevData.columns[destination.droppableId];
        if (!sourceColumn || !destColumn || !Array.isArray(sourceColumn.tasks) || !Array.isArray(destColumn.tasks)) return prevData;
        const sourceTasks = [...sourceColumn.tasks.filter(t => t && t.id)];
        const destTasks = [...destColumn.tasks.filter(t => t && t.id)];
        if (source.index >= sourceTasks.length || destination.index > destTasks.length) return prevData;
        const [removed] = sourceTasks.splice(source.index, 1);
        if (!removed) return prevData;
        destTasks.splice(destination.index, 0, removed);

        return {
          ...prevData,
          columns: {
            ...prevData.columns,
            [source.droppableId]: {
              ...sourceColumn,
              tasks: sourceTasks,
            },
            [destination.droppableId]: {
              ...destColumn,
              tasks: destTasks,
            },
          },
        };
      }
    });
  }, []);

  const handleOpenAddTask = useCallback(() => {
    setIsAddingTask(true);
    setAddTaskError('');
    setNewTaskTitle('');
    setNewTaskPriority(PRIORITY_OPTIONS[1]);
  }, []);

  const handleCancelAddTask = useCallback(() => {
    setIsAddingTask(false);
    setAddTaskError('');
    setNewTaskTitle('');
    setNewTaskPriority(PRIORITY_OPTIONS[1]);
  }, []);

  const handleCreateTask = useCallback((event) => {
    event.preventDefault();
    const title = newTaskTitle.trim();
    if (!title) {
      setAddTaskError('Defina um título para a tarefa.');
      return;
    }

    setData((prevData) => {
      const backlog = prevData.columns?.backlog;
      if (!backlog) return prevData;

      const newTask = {
        id: `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        priority: newTaskPriority,
      };

      return {
        ...prevData,
        columns: {
          ...prevData.columns,
          backlog: {
            ...backlog,
            tasks: [...(backlog.tasks || []), newTask],
          },
        },
      };
    });

    setIsAddingTask(false);
    setAddTaskError('');
    setNewTaskTitle('');
    setNewTaskPriority(PRIORITY_OPTIONS[1]);
  }, [newTaskPriority, newTaskTitle]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn('Falha ao salvar dados do Kanban:', error);
    }
  }, [data]);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div
        className="min-h-[calc(100vh-4rem)] w-full px-6 pb-10 pt-6 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">Quadro Kanban</h1>
            <p className="text-sm text-slate-500">Arraste e solte para priorizar e avançar tarefas.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenAddTask}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800 active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isAddingTask}
              type="button"
            >
              Nova tarefa
            </button>
            <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">Filtros</button>
          </div>
        </div>

        {isAddingTask && (
          <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <form onSubmit={handleCreateTask} className="flex flex-col gap-4 md:flex-row md:items-end">
              <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-slate-600">
                Título da tarefa
                <input
                  type="text"
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  placeholder="Ex.: Especificar requisitos da sprint"
                  value={newTaskTitle}
                  onChange={(event) => setNewTaskTitle(event.target.value)}
                  autoFocus
                />
              </label>
              <label className="flex w-full max-w-[12rem] flex-col gap-1 text-sm font-medium text-slate-600">
                Prioridade
                <select
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  value={newTaskPriority}
                  onChange={(event) => setNewTaskPriority(event.target.value)}
                >
                  {PRIORITY_OPTIONS.map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-emerald-500 active:translate-y-[1px]"
                >
                  Adicionar
                </button>
                <button
                  type="button"
                  onClick={handleCancelAddTask}
                  className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
                >
                  Cancelar
                </button>
              </div>
            </form>
            {addTaskError && <p className="mt-3 text-sm text-red-600">{addTaskError}</p>}
          </div>
        )}

        <div className="flex gap-5 overflow-x-auto pb-4">
          {Object.values(data.columns).map((column) => (
            <Droppable key={column.id} droppableId={column.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex w-80 min-w-[20rem] flex-col"
                >
                  <KanbanColumn
                    title={column.title}
                    color={column.color}
                    tasks={column.tasks}
                    isBacklog={column.id === 'backlog'}
                    onAddTask={handleOpenAddTask}
                    isAddDisabled={isAddingTask}
                  />
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
