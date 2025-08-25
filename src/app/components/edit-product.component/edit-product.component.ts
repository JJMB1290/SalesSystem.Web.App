import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Product } from '../../models/product';

import { Utilities } from '../../utilities/utilities';

@Component({
  selector: 'app-edit-product.component',
  standalone: false,
  templateUrl: './edit-product.component.html',
  styleUrl: './edit-product.component.scss'
})
export class EditProductComponent {
  editedProduct: Product;
  utilities: Utilities = new Utilities;

  constructor(
    public dialogRef: MatDialogRef<EditProductComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Product
  ) {
    this.editedProduct = { ...data };
  }

  onImageSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        this.editedProduct.image = base64;
      };
      reader.readAsDataURL(file);
    }
  }

  

  save() {
    this.dialogRef.close(this.editedProduct);
  }
  
  cancel() {
    this.dialogRef.close();
  }
}
