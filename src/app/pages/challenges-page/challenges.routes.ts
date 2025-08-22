import { Routes } from "@angular/router";
import { ChallengesLayoutComponent } from "./layouts/challenges-layout/challenges-layout.component";

const challengesRoutes: Routes = [

  {
    path: '',
    component: ChallengesLayoutComponent,
    children: [
      {
        path: 'basic',
        loadComponent: () => import('./basic-page/basic-page.component'),
      },
      {
        path: 'arrays',
        loadComponent: () => import('./arrays-page/arrays-page.component'),
      },
      {
        path: 'arrays-ngrx',
        loadComponent: () => import('./arrays-ngrx-page/arrays-ngrx-page.component'),
      },
      {
        path: 'ngrx-arrays-objects',
        loadComponent: () => import('./ngrx-arrays-objects-page/ngrx-arrays-objects-page.component'),
      },
      {
        path: 'ngrx-friendly-page',
        loadComponent: () => import('./ngrx-friendly-page/ngrx-friendly-page.component'),
      },
      {
        path: 'ngrx-task-manager-page',
        loadComponent: () => import('./ngrx-task-manager-page/ngrx-task-manager-page.component'),
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'path'
  }

]
export default challengesRoutes;
