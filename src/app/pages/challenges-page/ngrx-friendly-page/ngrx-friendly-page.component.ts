import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Task {
  id: number | null;
  title: string;
  completed: boolean;
}


interface TaskGroups {
  completed: Task[];
  pending: Task[];
}

interface TaskCount {
  completed: number;
  pending: number;
}

@Component({
  selector: 'app-ngrx-friendly-page',
  imports: [],
  templateUrl: './ngrx-friendly-page.component.html',
  styleUrl: './ngrx-friendly-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NgrxFriendlyPageComponent {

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


  toggleCompletedById(id: number): Task[] {
    return this.tasksA.map(t => t.id == id ? { ...t, completed: !t.completed } : t)
  }

  challengeOne(): void {
    console.log('tasks', this.tasksA);
    const newTaskList = this.toggleCompletedById(2);
    console.log('newTaskList', newTaskList);
  }

  mergeArrays(): Record<number, Task> {
    const newList = [...this.tasksA, ...this.tasksB];
    const newTaskList = newList.reduce((acc, item, index) => {
      acc[item.id!] = item;
      return acc;
    }, {} as Record<number, Task>);

    return newTaskList;
  }

  challengeTwo(): void {
    const mergeArray = this.mergeArrays();
    console.log('Object: ', mergeArray);
    console.log('Array: ', Object.values(mergeArray));
  }

  countTaskGroups(): TaskGroups {
    const initial: TaskGroups = { completed: [], pending: [] }
    return this.tasksA.reduce((acc, task, index) => {
      if (task.completed) {
        acc.completed = [...acc.completed, task];
      }
      else {
        acc.pending = [...acc.pending, task];
      }
      return acc;
    }, initial);
  }

  countTask(): TaskCount {
    const initial: TaskCount = { completed: 0, pending: 0 };
    return this.tasksA.reduce((acc, task, index) => {
      if (task.completed) {
        acc.completed = acc.completed + 1;
      }
      else {
        acc.pending = acc.pending + 1;
      }
      return acc;
    }, initial);
  }

  challengeThree(): void {
    console.log('countTaskGroups', this.countTaskGroups());
    console.log('countTask', this.countTask());
  }

  searchByTitle(title: string): Task[] {
    return this.tasksA
      .filter(t => t.title.toLowerCase().includes(title));
  }

  challengeFour(value: string): void {
    console.log('Search: ', this.searchByTitle(value.toLowerCase()));
  }

  sortByTitleAsc(): Task[] {
    const merged = Object.values(this.mergeArrays());
    const sorted = merged.sort((a, b) => (a.title.localeCompare(b.title)))
    return sorted;
  }

  challengeFive(): void {
    console.log('sortByTitleAsc', this.sortByTitleAsc());
  }

  paginate(tasks: Task[], page: number, pageSize: number): Task[] {

    const newPage = page * pageSize; //
    const endPage = pageSize + newPage;
    return tasks.slice(newPage, endPage);
  }

  challengeBonus(page: string, size: string): void {

    const merged = Object.values(this.mergeArrays());
    console.log(this.paginate(merged, Number(page), Number(size)));

  }




}
