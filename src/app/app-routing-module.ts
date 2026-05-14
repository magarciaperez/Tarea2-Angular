import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Main } from './main/main';
import { AdminProductos } from './admin-productos/admin-productos';

const routes: Routes = [
  { path: '', redirectTo: '/tienda', pathMatch: 'full' },
  { path: 'tienda', component: Main },
  { path: 'admin', component: AdminProductos },
  { path: '**', redirectTo: '/tienda' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }