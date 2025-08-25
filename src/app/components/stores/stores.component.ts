import { Component } from '@angular/core';
import { Store } from '../../models/store';
import { StoreService } from '../../services/store.service';
import { EditStore } from '../edit-store/edit-store';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-stores.component',
  standalone: false,
  templateUrl: './stores.component.html',
  styleUrl: './stores.component.scss'
})
export class StoresComponent {

  stores: Store[] = [];
  newStore: Partial<Store> = {};
  displayedColumns: string[] = ['Nombre', 'Dirección', 'actions'];
  loading: boolean = false;

  constructor(private storeService: StoreService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadStores();
  }

  loadStores() {
    this.loading = true;
    this.storeService.getAllStores().subscribe({
      next: (data) => {
        this.stores = data;
        console.log(this.stores)
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al cargar la información de las tienda');
      }
    });
  }

  createStore() {
    this.loading = true;

    if (!this.newStore.branchName || !this.newStore.address) return;

    this.storeService.createStore(this.newStore as Store).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('✅ Tienda creada exitosamente');
        this.loadStores();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al crear la tienda');
      }
    });
  }

  deleteStore(id: number) {
    this.loading =true;
    this.storeService.deleteStore(id).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('🗑️ Tiena eliminada correctamente');
        this.loadStores();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al eliminar la tienda');
      }
    });
  }

  editStore(store: Store) {
    const dialogRef = this.dialog.open(EditStore, {
          width: '400px',
          data: store
        });
    
        dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.updateStore(result);
        }
      });
  }

  updateStore(store: Store) {
    this.loading = true;

    this.storeService.updateStore(store.storeId, store).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('✅ Tiena actualizada');
        this.loadStores();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al actualizar la información');
      }
    });
  }

  showMessage(message: string) {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      verticalPosition: 'top'
    });
  }
}
