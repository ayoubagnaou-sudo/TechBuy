import {Injectable} from "@angular/core";
import {Product} from "../models/product.model";

@Injectable({
  providedIn: 'root'
})
export class CartService {

  public readonly CART_KEY = 'cart';

  public getCart(): Product[] {
    try {
      const raw = localStorage.getItem(this.CART_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed as Product[] : [];
    } catch {
      return [];
    }
  }

  public deleteCart(): void {
    localStorage.removeItem(this.CART_KEY);
  }

  public addProductToCart(product: Product): Product[] {
    const cart = this.getCart();
    const existing = cart.find((p: Product) => p.id === product.id);

    if (existing) {
      existing.quantity += product.quantity;
    } else {
      cart.push(product);
    }
    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
    return cart;
  }

  public removeProductFromCart(product: Product): Product[] {
    const cart = this.getCart().filter(p => p.id !== product.id);
    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
    return cart;
  }
}
