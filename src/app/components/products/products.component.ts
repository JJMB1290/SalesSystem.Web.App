import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { Message } from '../../utilities/message';
import { EditProductComponent } from '../edit-product.component/edit-product.component';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Utilities } from '../../utilities/utilities';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {

  products: Product[] = [];
  product!: Product;
  utilities: Utilities = new Utilities;
  newProduct: Partial<Product> = { stock: 1 };
  message : any = Message;
  loading = false;

  constructor(
    private productService: ProductService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }
  
  onImageSelected(event: any) {
    const file: File = event.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        this.newProduct.image = base64;
      };
      reader.readAsDataURL(file);
    }
  }
  editProduct(product: Product) {
    const dialogRef = this.dialog.open(EditProductComponent, {
      width: '400px',
      data: product
    });

    dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.updateProduct(result);
    }
  });
  }

  loadProducts() {
    this.loading = true;

    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al cargar productos');
      }
    });
  }
  
  createProduct() {
    if (!this.newProduct.code || !this.newProduct.description) return;
    this.loading = true;

    this.productService.createProduct(this.newProduct as Product).subscribe({
      next: () => {
        this.loading = false;
        this.newProduct = {stock:1};
        this.showMessage('✅ Producto creado');
        this.loadProducts();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al crear producto');
      }
    });
  }

  updateProduct(product: Product) {
  this.loading = true;
  this.productService.updateProduct(product.productId, product).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('✅ Producto actualizado');
        this.loadProducts();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al actualizar');
      }
    });
  }

  deleteProduct(id: number) {
    this.loading =true;
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.loading = false;
        this.showMessage('🗑️ Producto eliminado');
        this.loadProducts();
      },
      error: () => {
        this.loading = false;
        this.showMessage('❌ Error al eliminar producto');
      }
    });
  }

  getImageSrc(base64?: string): string {
    if (!base64) return '';
    return `data:image/png;base64,${base64}`;
  }

  showMessage(message: string) {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      verticalPosition: 'top'
    });
  }
}
