import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Store } from '../../models/store';


@Component({
  selector: 'app-edit-store',
  standalone: false,
  templateUrl: './edit-store.html',
  styleUrl: './edit-store.scss'
})
export class EditStore {
  editedStore: Store;

  constructor(
      public dialogRef: MatDialogRef<EditStore>,
      @Inject(MAT_DIALOG_DATA) public data: Store
    ) {
      this.editedStore = { ...data };
    }
    save() {
    this.dialogRef.close(this.editedStore);
  }

  cancel() {
    this.dialogRef.close();
  }
  
}
