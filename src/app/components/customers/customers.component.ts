import { Component } from '@angular/core';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-customers.component',
  standalone: false,
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss'
})
export class CustomersComponent {
  customers: Customer[] = [];
  newCustomer: Partial<Customer> = {};
  displayedColumns: string[] = ['firstName', 'lastName', 'address', 'actions'];
  loading = false;

  constructor(private customerService: CustomerService,
              private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  showMessage(message: string) {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      verticalPosition: 'top'
    });
  }

  loadCustomers() {
    this.loading=true;
    this.customerService.getAll().subscribe({
      next: (data) => {
        this.customers = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al cargar clientes');
      }
    });
    return this.customers;
  }



  createCustomer() {
    this.loading = true;
    if (!this.newCustomer.firstName || !this.newCustomer.lastName) return;

    this.customerService.create(this.newCustomer as Customer).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('✅ Cliente creado');
        this.newCustomer = {}; // limpiar formulario
        this.loadCustomers();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al crear cliente');
      }
    });
  }

  deleteCustomer(id: number) {
    this.loading = true;
    this.customerService.delete(id).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('🗑️ Cliente eliminado');
        this.loadCustomers();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al eliminar cliente');
      }
    });
  }

  updateCustomer(id : number){
    this.loading = true;
    const customer  = this.customers.find(c => c.customerId === id);
    if(customer){
      this.customerService.update(customer.customerId, customer).subscribe({
        next: () => {
          this.loading = false;
          this.showMessage('✅ Cliente actualizado');
        },
        error: () => {
          this.loading = false;
          this.showMessage('❌ Error al actualizar cliente');
        }
      });
    }
  }
}
