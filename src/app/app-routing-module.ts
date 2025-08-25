import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './components/products/products.component';
import { StoresComponent } from './components/stores/stores.component';
import { CustomersComponent } from './components/customers/customers.component';

const routes: Routes = [

  { path: 'products', component: ProductsComponent },
  { path: 'stores', component: StoresComponent },
  { path: 'customers', component: CustomersComponent },
  { path: '**', redirectTo: 'products' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
