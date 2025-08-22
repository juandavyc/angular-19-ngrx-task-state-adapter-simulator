# Mini Task Manager con NgRx-Style State

Este proyecto es una implementación **lite** de un manejador de estado estilo NgRx **sin usar librerías externas**, solo con TypeScript + Angular.  
La idea es entender los principios de **normalización de estado, reducers y selectors** usando `Record` y `ids`.

---

## 🚀 Características

- Normalización de estado (`ids` + `entities`)
- Merge de listas con override de duplicados
- CRUD básico:
  - `addTask`
  - `updateTask`
  - `removeTask`
- Selectores:
  - `selectAll`
  - `selectCompleted`
  - `selectPending`
  - `selectById`

---

## 🛠️ Tecnologías

- Angular 20
- TypeScript
- ChangeDetection `OnPush`

---


const mergedTask = this.mergeTasks();
const state = this.createState(mergedTask);

// Añadir tarea
const newTask = { id: null, title: "Nueva tarea", completed: false };
const newTaskState = this.addTask(state, newTask);

// Seleccionar todas
console.log(this.selectAll(newTaskState));
