import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {
  name: string = '';
  price: number = 0;

  @Output() productoCreado = new EventEmitter<any>();

  add(){
    if (this.name.trim() === '' || this.price <= 0){
      return;
    }

    const newProduct = {
      id: 0,
      name: this.name,
      price: this.price
    };

    this.productoCreado.emit(newProduct);

    this.name = '';
    this.price = 0;
  }

}
