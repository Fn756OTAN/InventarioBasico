import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent {

  @Input() products: any[] = [];

  @Output() productDeleted = new EventEmitter<number>();

  delete(id: number) {
    this.productDeleted.emit(id);
  }
}
