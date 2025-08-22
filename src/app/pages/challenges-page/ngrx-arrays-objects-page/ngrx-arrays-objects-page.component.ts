import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Task {
  id: number | null;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-ngrx-arrays-objects-page',
  imports: [],
  templateUrl: './ngrx-arrays-objects-page.component.html',
  styleUrl: './ngrx-arrays-objects-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NgrxArraysObjectsPageComponent {

  codeTask = `
  const tasks: Task[] = [
    { id: 1, title: "Estudiar Angular", completed: false },
    { id: 2, title: "Practicar TypeScript", completed: true },
    { id: 3, title: "Hacer ejercicio", completed: false }
  ];`;

  codeTaskB = `
  const tasksB: Task[] = [
    { id: 2, title: "Practicar TypeScript Avanzado", completed: true },
    { id: 3, title: "Hacer ejercicio", completed: false }
  ];`;

  codeTaskC = `
  const tasks: Task[] = [
    { id: 1, title: "Angular", completed: true },
    { id: 2, title: "React", completed: false },
    { id: 3, title: "Vue", completed: true },
    { id: 4, title: "Svelte", completed: false }
  ];`;

  codeTaskD1 = `
  [
    { id: 1, title: "Angular", completed: true },
    { id: 2, title: "React", completed: false }
  ]`;
  codeTaskD2 = `
  {
    1: { id: 1, title: "Angular", completed: true },
    2: { id: 2, title: "React", completed: false }
  }`;

  private tasks: Task[] = [
    { id: 1, title: "Estudiar Angular", completed: false },
    { id: 4, title: "Practicar TypeScript", completed: true },
    { id: 5, title: "Hacer ejercicio", completed: false }
  ];

  private tasksB: Task[] = [
    { id: 2, title: "Practicar TypeScript Avanzado", completed: true },
    { id: 3, title: "Hacer ejercicio", completed: false }
  ];

  updateTaskById(id: number, newTitle: string): Task[] {
    return (this.tasks).map(task =>
      task.id === id ? { ...task, title: newTitle } : task
    )
  }

  challengeOne(): void {
    console.log('original task: ', this.tasks);
    const newTaskList = this.updateTaskById(2, "Practice TypeScript");
    console.log('newTaskList: ', newTaskList);
  }

  deleteTaskById(id: number) {
    return (this.tasks).filter(task => task.id != id);
  }

  challengeTwo(): void {
    console.log('original task: ', this.tasks);
    const newTaskList = this.deleteTaskById(1);
    console.log('newTaskList: ', newTaskList);
  }

  mergeTasks(tasksA: Task[], tasksB: Task[]): Task[] {
    return [...tasksA, ...tasksB]
      .sort((a, b) => (a.id || 0) - (b.id || 0));
  }

  challengeThree(): void {
    const newListTask = this.mergeTasks(this.tasks, this.tasksB);
    console.log('newListTask', newListTask);
  }

  groupByCompleted(tasks: Task[]): { completed: Task[], pending: Task[] } {
    // const completed = tasks.filter(t => t.completed === true);
    // const pending = tasks.filter(t => t.completed === false);
    // return { completed, pending }

    return tasks.reduce((acc, task, index) => {
      if(task.completed){
        acc.completed = [...acc.completed, task];
      }
      else{
          acc.pending = [...acc.pending, task];
      }

      return acc;
    }, { completed: [] as Task[], pending: [] as Task[] })
  }

  challengeFour(): void {
    const newListTask = this.mergeTasks(this.tasks, this.tasksB);

    const groupBy = this.groupByCompleted(newListTask);

    console.log('groupBy: ', groupBy);
  }

  normalizeTasks(tasks: Task[]): Record<number, Task> {
    const toReturn = tasks.reduce((acc, task, index) => {
      acc[task.id!] = task;
      return acc;
    }, {} as Record<number, Task>)

    return toReturn;
  }

  challengeFive(): void {

    const normalized = this.normalizeTasks(this.tasks);

    console.log('normalized', normalized);

    const denormalized = Object.values(normalized);
    console.log('denormalized', denormalized);

    const onlyKeys = Object.keys(normalized);

    console.log('onlyKeys', onlyKeys);

  }

 }
