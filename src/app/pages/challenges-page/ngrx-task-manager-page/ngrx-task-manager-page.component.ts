import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Task {
  id: number | null;
  title: string;
  completed: boolean;
}

interface TaskState {
  ids: number[];
  entities: Record<number, Task>;
}

@Component({
  selector: 'app-ngrx-task-manager-page',
  imports: [],
  templateUrl: './ngrx-task-manager-page.component.html',
  styleUrl: './ngrx-task-manager-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NgrxTaskManagerPageComponent {

  private tasksA: Task[] = [
    { id: 1, title: "Estudiar Angular", completed: false },
    { id: 2, title: "Practicar TypeScript", completed: true },
    { id: 3, title: "Hacer ejercicio", completed: false }
  ];

  private tasksB: Task[] = [
    { id: 2, title: "Estudiar JAVA", completed: false },
    { id: 4, title: "Practicar TypeScript 2", completed: true },
    { id: 5, title: "Estudiar la Tarea", completed: true }
  ];


  createState(tasks: Task[]): TaskState {
    const initial: TaskState = { ids: [], entities: {} };
    const overrideTasks = tasks.reduce((acc, item, index) => {
      acc.ids = [...acc.ids, item.id!];
      acc.entities[item.id!] = item;
      return acc;
    }, initial);

    return overrideTasks;
  }
  mergeTasks(): Task[] {
    const merged = [...this.tasksA, ...this.tasksB];
    return merged;
  }


  addTask(state: TaskState, task: Task): TaskState {

    const nextId = state.ids.length > 0 ? Math.max(...state.ids) + 1 : 1;
    if (state.ids.includes(nextId)) {
      return state;
    }

    return {
      ids: [...state.ids, nextId],
      entities: {
        ...state.entities, [nextId]: { ...task, id: nextId }
      }
    }

  }

  updateTask(state: TaskState, task: Task): TaskState {

    if (!state.ids.includes(task.id!)) {
      return state;
    }

    return {
      ids: [...state.ids],
      entities: {
        ...state.entities, [task.id!]: task
      }
    }

  }

  removeTask(state: TaskState, id: number): TaskState {
    if (!state.ids.includes(id)) {
      return state;
    }

    const tasks = Object.values(state.entities);
    const newTasks = tasks.filter(t => t.id != id);
    const newState = this.createState(newTasks);

    return {
      ids: [...newState.ids],
      entities: { ...newState.entities }
    }
  }

  selectAll(state: TaskState): Task[] {
    return Object.values(state.entities);
  }

  selectCompleted(state: TaskState): Task[] {
    return Object.values(state.entities).filter(t => t.completed === true);
  }
  selectPending(state: TaskState): Task[] {
    return Object.values(state.entities).filter(t => t.completed === false);
  }
  selectById(state: TaskState, id: number): Task | undefined {
    return Object.values(state.entities).find(t => t.id === id);
  }
  challengeOne(): void {
    const mergedTask = this.mergeTasks();
    const newTask = { id: null, title: "Estudiar la Tarea", completed: true }
    const state = this.createState(mergedTask);
    const newTaskState = this.addTask(state, newTask);
    console.log(newTaskState);

  }

  challengeTwo(): void {
    const mergedTask = this.mergeTasks();
    const newTask = { id: 1, title: "xxx xx xxx", completed: false }
    const state = this.createState(mergedTask);
    const newTaskState = this.updateTask(state, newTask);
    console.log(newTaskState);
  }

  challengeThree(): void {
    const mergedTask = this.mergeTasks();
    const removeTask = 1;
    const state = this.createState(mergedTask);
    const newTaskState = this.removeTask(state, removeTask);
    console.log(newTaskState);
  }
  challengeFour(): void {
    const mergedTask = this.mergeTasks();
    const state = this.createState(mergedTask);
    const all = this.selectAll(state);
    console.log('all', all);
  }
  // five xd

  challengeSix(): void {
    const mergedTask = this.mergeTasks();
    const state = this.createState(mergedTask);
    const completed = this.selectCompleted(state);
    console.log('completed', completed);
  }

  challengeSeven(): void {
    const mergedTask = this.mergeTasks();
    const state = this.createState(mergedTask);
    const pending = this.selectPending(state);
    console.log('completed', pending);
  }
  challengeEight(): void {
    const mergedTask = this.mergeTasks();
    const state = this.createState(mergedTask);
    const selectById = this.selectById(state, 1);
    console.log('selectById', selectById);
  }


}
