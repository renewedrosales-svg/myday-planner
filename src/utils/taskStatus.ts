export type TaskStatus = 'overdue' | 'today' | 'upcoming' | 'completed';

export const getTaskStatus = (task: any): TaskStatus => {
  if (task.is_completed) return 'completed';

  const now = new Date();

  const taskDateTime = new Date(
    `${task.task_date}T${task.task_time}`
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const taskDay = new Date(task.task_date);
  taskDay.setHours(0, 0, 0, 0);

  if (taskDateTime < now) return 'overdue';

  if (taskDay.getTime() === today.getTime()) return 'today';

  return 'upcoming';
};

export const sortTasksByPriority = (tasks: any[]) => {
  const priorityOrder = {
    overdue: 1,
    today: 2,
    upcoming: 3,
    completed: 4,
  };

  return tasks.sort((a, b) => {
    const statusA = getTaskStatus(a);
    const statusB = getTaskStatus(b);

    return priorityOrder[statusA] - priorityOrder[statusB];
  });
};