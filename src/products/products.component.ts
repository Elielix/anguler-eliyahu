import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  code: string;
  name: string;
  price: number;
  picture: string;
  inStock: boolean;
  rating?: number;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent {
  products: Product[] = [
    {
      code: 'P001',
      name: 'Rose Plant',
      price: 25,
      picture: 'assets/plants/rose-plant.jpg',
      inStock: true,
      rating: 4.2,
    },
    {
      code: 'P002',
      name: 'Succulent Plant',
      price: 30,
      picture: 'assets/plants/succulent-plant.jpg',
      inStock: true,
      rating: 4.8,
    },
    {
      code: 'P003',
      name: 'Bonsai Plant',
      price: 45,
      picture: 'assets/plants/bonsai-plant.jpg',
      inStock: false,
      rating: 4.0,
    },
    {
      code: 'P004',
      name: 'Orchid Plant',
      price: 20,
      picture: 'assets/plants/orchid-plant.jpg',
      inStock: true,
      rating: 3.7,
    },
    {
      code: 'P005',
      name: 'Tulip Plant',
      price: 60,
      picture: 'assets/plants/tulip-plant.jpg',
      inStock: true,
      rating: 4.5,
    },
    {
      code: 'P006',
      name: 'Cactus Plant',
      price: 35,
      picture: 'assets/plants/cactus-plant.jpg',
      inStock: false,
      rating: 4.1,
    },
  ];

  buyProduct(p: Product) {
    alert(`You bought: ${p.name} for ${p.price}`);
  }
}
