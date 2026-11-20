import { Route } from '@angular/router';
import { FrontComponent } from './templates/front/front.component';
import { AdminComponent } from './templates/admin/admin.component';
import { NF404Component } from './components/nf404/nf404.component';
import { authGuard } from './auth/guards/auth.guard';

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
    data: { preload: true },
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
    path: 'cv/list',
    data: { preload: true },
    loadComponent: () =>
      import('./master-details-cv/master-details-cv.component').then(
        (c) => c.MasterDetailsCvComponent,
      ),
    children: [
      {
        path: ':id',
        data: { preload: true },
        loadComponent: () =>
          import('./cv/details-cv/details-cv.component').then(
            (c) => c.DetailsCvComponent,
          ),
      },
    ],
  },
  {
    path: 'cv/search',
    loadComponent: () =>
      import('./cv/autocomplete/autocomplete.component').then(
        (c) => c.AutocompleteComponent,
      ),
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
      {
        path: 'currency-selector',
        loadComponent: () =>
          import('./tp2/currency-selector/country-currency-selector.component').then(
            (c) => c.CountryCurrencySelectorComponent,
          ),
      },
      {
        path: 'products-filter',
        loadComponent: () =>
          import('./tp2/products-filter/products-filter.component').then(
            (c) => c.ProductsFilterComponent,
          ),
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
