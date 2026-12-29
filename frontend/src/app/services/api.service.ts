import { Injectable } from '@angular/core';
import {Category} from "../models/category.model";
import {Product} from "../models/product.model";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly apiUrl = environment.apiUrl;

  public getProducts(categoryId: number = -1): Promise<Product[]> {
    const url = new URL('products', this.apiUrl);
    if (categoryId !== -1) {
      url.searchParams.append('category', categoryId.toString());
    }
    return this.getJson<Product[]>(url);
  }

  public getBestProducts(): Promise<Product[]> {
    return this.getJson<Product[]>('products/best');
  }

  public getSuggestedProducts(): Promise<Product[]> {
    return this.getJson<Product[]>('products/suggested');
  }

  public getCategories(): Promise<Category[]> {
    return this.getJson<Category[]>('categories');
  }

  public getCategory(id: number): Promise<Category> {
    return this.getJson<Category>('categories/' + id);
  }

  public getProduct(id: number): Promise<Product> {
    return this.getJson<Product>('products/' + id);
  }

  private getJson<T>(url: string | URL): Promise<T> {
    return this.doRequest(url).then(response => {
      if (!response.ok) {
        throw new Error(`Requête échouée (${response.status}) : ${url.toString()}`);
      }
      return response.json() as Promise<T>;
    });
  }

  private doRequest(url: string | URL, body: object | null = null): Promise<Response> {
    return fetch(new URL(url, this.apiUrl), {
      method: body ? 'POST' : 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(body) as BodyInit|null
    });
  }
}
