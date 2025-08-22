import { ChangeDetectionStrategy, Component } from '@angular/core';

type MapOperation = (n0: number, n1: number) => number;


@Component({
  selector: 'app-basic-page',
  imports: [],
  templateUrl: './basic-page.component.html',
  styleUrl: './basic-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BasicPageComponent {

  operations = new Map<string, MapOperation>();

  constructor() {

    this.operations.set("+", (_n0: number, _n1: number) => _n0 + _n1);
    this.operations.set("-", (_n0: number, _n1: number) => _n0 - _n1);
    this.operations.set("*", (_n0: number, _n1: number) => _n0 * _n1);
    this.operations.set("/", (_n0: number, _n1: number) => _n0 / _n1);

  }
  resultOperation(symbol: string, n0: number, n1: number, result: string): void {
    console.log(`${n0} ${symbol} ${n1} = ${result}`);
  }

  addition(n0: number, n1: number) {
    const result = n0 + n1;
    this.resultOperation("+", n0, n1, result.toString());
  }
  subtraction(n0: number, n1: number) {
    const result = n0 - n1;
    this.resultOperation("-", n0, n1, result.toString());
  }
  division(n0: number, n1: number) {
    const result = n0 / n1;
    this.resultOperation("/", n0, n1, result.toString());
  }
  multiplication(n0: number, n1: number) {
    const result = n0 * n1;
    this.resultOperation("*", n0, n1, result.toString());
  }

  challengeNumberZero(): void {
    const nombre = 'juan';
    const edad = 17;
    console.log(`Hola, soy ${nombre} y tengo ${edad} años.`);
  }

  challengeNumberOne(n0: string, n1: string): void {
    const numberZero = Number(n0);
    const numberOne = Number(n1);
    this.addition(numberZero, numberOne);
    this.subtraction(numberZero, numberOne);
    this.multiplication(numberZero, numberOne);
    this.division(numberZero, numberOne);
  }

  challangeNumberTwo(n: string): void {
    const number = Number(n);

    if (number > 0) console.log(number, "positivo");
    else if (number < 0) console.log(number, "negativo");
    else console.log(number, "cero");

  }

  challangeNumberThree(): void {

    console.log("loop with for");
    for (let i = 1; i <= 10; i++) {
      console.log(i);
    }
    console.log("loop with while");
    let i = 1;
    while (i <= 10) {
      console.log(i);
      i++;
    }
    console.log("loop with for loop for objects");
    const numberList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    for (const number of numberList) {
      console.log(number);
    }

  }

  sayHello(name: string): string {
    return `Hola, ${name}!`
  }

  challangeNumberFour(name: string): void {
    const say = this.sayHello(name);
    console.log(say);
  }


  challangeBonus(n0: string, n1: string, symbol: string): void {
    const numberZero = Number(n0);
    const numberOne = Number(n1);

    const operation = this.operations.get(symbol);
    if (!operation) return;

    const result = operation(numberZero, numberOne);

    this.resultOperation(symbol, numberZero, numberOne, result.toString());

  }


}
