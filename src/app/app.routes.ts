import { Route } from '@angular/router';
import { TodoComponent } from './todo/todo/todo.component';
import { MiniWordComponent } from './directives/mini-word/mini-word.component';
import { ColorComponent } from './components/color/color.component';
import { FrontComponent } from './templates/front/front.component';
import { AdminComponent } from './templates/admin/admin.component';
import { LoginComponent } from './auth/login/login.component';
import { NF404Component } from './components/nf404/nf404.component';
import { authGuard } from './auth/guards/auth.guard';
import { AddCvComponent } from './cv/add-cv/add-cv.component';
import { CvComponent } from './cv/cv/cv.component';
import { DetailsCvComponent } from './cv/details-cv/details-cv.component';
import { RhComponent } from './optimizationPattern/rh/rh.component';
import { TtcComponent } from './ttc/ttc/ttc.component';
import { Ttc2Component } from './ttc2/ttc2.component';

export const routes: Route[] = [
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component').then((c) => c.LoginComponent),
  },
  {
    path: 'rh',
    loadComponent: () =>
      import('./optimizationPattern/rh/rh.component').then(
        (c) => c.RhComponent,
      ),
  },
  {
    path: 'cv',
    loadComponent: () =>
      import('./cv/cv/cv.component').then((c) => c.CvComponent),
  },
  {
    path: 'cv/add',
    loadComponent: () =>
      import('./cv/add-cv/add-cv.component').then((c) => c.AddCvComponent),
    canActivate: [authGuard],
  },
  {
    path: 'cv/:id',
    loadComponent: () =>
      import('./cv/details-cv/details-cv.component').then(
        (c) => c.DetailsCvComponent,
      ),
  },
  {
    path: '',
    component: FrontComponent,
    children: [
      {
        path: 'todo',
        loadComponent: () =>
          import('./todo/todo/todo.component').then((c) => c.TodoComponent),
      },
      {
        path: 'word',
        loadComponent: () =>
          import('./directives/mini-word/mini-word.component').then(
            (c) => c.MiniWordComponent,
          ),
      },
      {
        path: 'ttc',
        loadComponent: () =>
          import('./ttc/ttc/ttc.component').then((c) => c.TtcComponent),
      },
      {
        path: 'ttc2',
        loadComponent: () =>
          import('./ttc2/ttc2.component').then((c) => c.Ttc2Component),
      },
    ],
  },
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      {
        path: 'color',
        loadComponent: () =>
          import('./components/color/color.component').then(
            (c) => c.ColorComponent,
          ),
      },
    ],
  },
  { path: '**', component: NF404Component },
];
