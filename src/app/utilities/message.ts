import { MatSnackBar } from "@angular/material/snack-bar";

export class Message{
    constructor(private snackBar: MatSnackBar){}

    showMessage(message: string) {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      verticalPosition: 'top'
    });
  }
}

