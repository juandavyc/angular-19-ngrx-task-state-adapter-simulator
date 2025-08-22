import { ChangeDetectionStrategy, Component } from '@angular/core';
import { findIndex } from 'rxjs';

interface Car {
  brand: string;
  year: number;
  color: string;
  mileage?: number;
}
interface User {
  id: number;
  name: string;
}


@Component({
  selector: 'app-arrays-page',
  imports: [],
  templateUrl: './arrays-page.component.html',
  styleUrl: './arrays-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ArraysPageComponent {


  codeSnippet = `const users = [
    { id: 1, name: "Ana" },
    { id: 2, name: "Luis" },
    { id: 3, name: "María" },
  ];`;

  codeAdd = `{ id: 4, name: "Juan" }.`;

  codeMerge = `[
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 3, name: "C" }
]`;



  challengeOneNative(): void {

    const nameList = ['ANDREA', 'LILIANA', 'JOSE', 'WALTER', 'MARTHA'];

    const firstName = nameList[0];
    const lastName = nameList[nameList.length - 1];

    console.log('nameList: ', nameList);
    console.log('firstName: ', firstName);
    console.log('lastName: ', lastName);

    nameList.push('JUANA');

    console.log('newNameList: ', nameList);

    nameList.shift();

    console.log('newNameList: ', nameList);

  }

  challengeOneNativeReactive(): void {
    const nameList: string[] = ['ANDREA', 'LILIANA', 'JOSE', 'WALTER', 'MARTHA'];
    const ageList: number[] = [2, 4, 5, 6, 2, 23, 5, 6, 7];
    const firstName = nameList[0];
    const lastName = nameList[nameList.length - 1];

    console.log('nameList: ', nameList);
    console.log('firstName: ', firstName);
    console.log('lastName: ', lastName);

    const newNameList: string[] = [...nameList, 'JUANA'];

    console.log(newNameList);

    const removeFirstName = newNameList.slice(1);

    console.log('removeFirstName', removeFirstName);

    const addNewNameToFirst = ['KAREN', ...removeFirstName];

    console.log('addNewNameToFirst', addNewNameToFirst);

    // es para practica :3
    const orderNames = [...addNewNameToFirst].sort((a, b) => a.localeCompare(b));

    console.log('orderNames', orderNames);

    const orderAgesAsc = [...ageList].sort((a, b) => a - b);
    console.log('orderAgesAsc', ageList, orderAgesAsc);

    const orderAgesDesc = [...ageList].sort((a, b) => b - a);
    console.log('orderAgesDesc', ageList, orderAgesDesc);


    const numberListSome2 = [...orderAgesDesc].some(number => number === 19);
    console.log('numberListSome2: ', numberListSome2);

    const numberFind2Value: number | undefined = [...orderAgesDesc].find(number => number === 2)
    console.log('numberFind2Value: ', numberFind2Value);

    const numberFindIndex = [...orderAgesDesc].findIndex(n => n === 2);
    console.log('numberFindIndex: ', numberFindIndex);

  }

  challengeTwo(): void {
    const numbers: number[] = [1, 2, 3, 4, 5];

    const sumOfNumbers: number = numbers
      .map(number => number * 2)
      .filter(number => number > 5)
      .reduce((acc, num) => (acc + num), 0);

    console.log('newNumberList:', sumOfNumbers);

    const numbersGreaterThanZero = (n: number) => n > 0;

    console.log('numbersGreaterThanZero:', numbers.every(numbersGreaterThanZero));


  }

  challengeThree(): void {
    const car: Car = {
      brand: 'BMW',
      year: 2024,
      color: 'White and Blue',
    };

    console.log('car', car);
    const newColor = 'Green';
    const newCarColor: Car = { ...car, color: newColor };
    console.log('car color', newCarColor);
    const mileage = 123434;
    const newCarMileage: Car = { ...car, mileage: mileage };
    console.log('car mileage', newCarMileage);

  }


  challengeFour(): void {

    const users: User[] = [
      { id: 1, name: "Ana" },
      { id: 2, name: "Luis" },
      { id: 3, name: "María" },
    ];


    const userWithId2: User | undefined = users
      .find(u => u.id === 323);

    if (userWithId2)
      console.log('userWithId2', userWithId2);
    else
      console.log('userWithId2 not found');

    // delete index 1, but the idea is delete with id 1 xd
    const newUserList: User[] = users.slice(1)
    console.log('newUserList', newUserList);


    const newUserList2: User[] = users.filter(u => u.id != 1);
    console.log('newUserList2', newUserList2);
  }


  challengeBonus(): void {

    const ids: number[] = [1, 2, 3];
    const names: string[] = ["A", "B", "C"];

    console.log(ids);
    const newArray: (string | number)[] = [...names, ...ids];

    const newNamesWithId: User[] = names
      .map((name, key) => {
        return {
          id: ids[key], name
        }
      });

    console.log('newNamesWithId', newNamesWithId);

    if (newNamesWithId.some(ob => ob.id == 1 && ob.name == "A"))
      console.log("ob=> ob.id == 1 && ob.name == 'A': -> hiii");



    const idsGraterThanZero = (user: User) => user.id >= 0;

    const allIdsGraterThanZero: boolean = newNamesWithId.every(idsGraterThanZero);


    console.log('allIdsGraterThanZero', allIdsGraterThanZero);


  }
}
