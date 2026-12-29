import {Product} from "./product.model";

export interface CategoryInit {
  id?: number|null;
  name?: string|null;
}

export class Category {
  public id: number|null;
  public name: string|null;
  products: Product[] = [];

  public constructor({id = null, name = null}: CategoryInit = {}) {
    this.id = id;
    this.name = name;
  }
}
