import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'InvetarioBasico';
  productos: Product[] = [];
  sgId: number = 1;

  agregarProducto(product: Product){
    product.id = this.sgId++;
    this.productos.push(product);
  }

  eliminarProducto(id: number){
    this.productos = this.productos.filter(p => p.id !== id);
  }

  get total(): number {
    return this.productos.reduce((sum, p) => sum + p.price, 0);
  }
}

