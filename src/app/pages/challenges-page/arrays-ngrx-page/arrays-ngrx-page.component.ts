import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Task {
  id: number | null;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-arrays-ngrx-page',
  imports: [],
  templateUrl: './arrays-ngrx-page.component.html',
  styleUrl: './arrays-ngrx-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ArraysNgrxPageComponent {



  codeImmutability = `const person = {
    name: "Juan",
    address: {
      city: "Bogotá",
      zip: 11001
    }
  };`;

  codeInterface = `
  interface Task {
  id: number;
  title: string;
  completed: boolean;
}`;

  codeTask = `const tasks: Task[] = [
  { id: 1, title: "Estudiar Angular", completed: false },
  { id: 2, title: "Practicar TypeScript", completed: true },
  { id: 3, title: "Hacer ejercicio", completed: false }
];`;

  codePerson = `
  const person = {
    name: "Juan",
    address: {
      city: "Bogotá",
      zip: 11001
    }
  };`;
  numberSquare(n: number): number {
    return n * n;
  }

  challengeOne(): void {
    const numbers: number[] = [1, 2, 3, 4, 5];
    const numberList = numbers.map(this.numberSquare);
    console.log('numberList', numbers, numberList);
  }

  challengeTwo(): void {
    const words: string[] = ["Angular", "React", "Vue", "Svelte"];
    const isAllString = (element: any) => typeof element === "string";
    if (words.every(isAllString)) {
      const wordsStartWithA = words
        .filter(word => word.startsWith("A"));
      console.log('wordsStartWithA', wordsStartWithA);
    }
  }

  numberAddition(a: number, b: number): number {
    return a + b;
  }

  challengeThree(): void {
    const expenses: number[] = [1200, 3400, 2000, 500];

    const totalSum = expenses.reduce((acc, num) => this.numberAddition(acc, num), 0);
    // simplify
    // const totalSum = expenses.reduce(this.numberAddition, 0);
    console.log(totalSum);

  }

  challengeFour(): void {
    const person = {
      name: "Juan",
      address: {
        city: "Bogotá",
        zip: 11001
      }
    };

    const newCity = "Medellin";
    const newPerson = { ...person, address: { ...person.address, city: newCity } };

    console.log('person', person);
    console.log('newPerson', newPerson);

  }

  getCompletedTask(tasks: Task[]): Task[] {
    return tasks.filter(task => task.completed === true)
  }

  toggleTask(tasks: Task[]): Task[] {
    return tasks.map(task => ({
      ...task, completed: !task.completed
    }));
  }
  toggleTaskById(tasks: Task[], id: number): Task[] {
    // return tasks
    //   .filter(task => task.id == id)
    //   .map(task => ({
    //     ...task, completed: !task.completed
    //   }));

    return tasks
      .map(task => task.id === id ? { ...task, completed: !task.completed } : task)
  }


  nextId(tasks: Task[]): number {
    const maxId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id!)) : 0;
    const nextId = maxId + 1;
    return nextId;
  }
  addTask(tasks: Task[], newTitle: string): Task[] {
    const nextId = this.nextId(tasks);
    return [...tasks, { id: nextId, title: newTitle, completed: false }]

  }

  challengesBonus(): void {
    const tasks: Task[] = [
      { id: 1, title: "Estudiar Angular", completed: false },
      { id: 2, title: "Practicar TypeScript", completed: true },
      { id: 3, title: "Hacer ejercicio", completed: false }
    ];
    console.log('tasks', tasks);

    const completedTask = this.getCompletedTask(tasks);

    console.log('completedTask', completedTask);

    const toggleTask = this.toggleTask(tasks);
    console.log('toggleTask', toggleTask);


    const toggleTaskById = this.toggleTaskById(tasks, 1);
    console.log('toggleTaskById', toggleTaskById);


    const newTaskTitle = "Hacer la Comida";

    const newTaskList = this.addTask(tasks, newTaskTitle);

    console.log('newTaskList', newTaskList);

    // max y min
    const numbers: number[] = [1, 2, 3, 4, 5];

    const max = Math.max(...numbers);
    const min = Math.min(...numbers, 0);

    const currentPage = Math.floor(Math.random() * (max + 1));

    const isLast = currentPage === max;
    const isFirst = currentPage === min;
    console.log({ max }, { min }, { currentPage }, { isLast }, { isFirst });

  }

}
