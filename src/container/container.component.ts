import { Component } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { HeaderComponent } from '../header/header.component';
import { NotificationComponent } from '../notification/notification.component';
import { BranchComponent } from '../branch/branch.component';
import { PlantComponent } from '../plant/plant.component';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-container',
  standalone: true,
  imports: [
    NavComponent,
    HeaderComponent,
    NotificationComponent,
    BranchComponent,
    PlantComponent,
    ProductsComponent,
  ],
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.css'],
})
export class ContainerComponent {}
