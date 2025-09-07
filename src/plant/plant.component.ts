import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-plant',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './plant.component.html',
  styleUrls: ['./plant.component.css'],
})
export class PlantComponent {
  plantName: string = '';
  price: number | null = null;
  quantity: number | null = null;
  totalPriceMessage: string = '';

  calculateTotal() {
    if (this.price !== null && this.quantity !== null) {
      const total = this.price * this.quantity;
      this.totalPriceMessage = `The total price is: ${total}`;
    } else {
      this.totalPriceMessage = 'Please enter both price and quantity.';
    }
  }

  clearFields() {
    this.plantName = '';
    this.price = null;
    this.quantity = null;
    this.totalPriceMessage = '';
  }
}
