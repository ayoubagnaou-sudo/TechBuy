import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Product} from "../../models/product.model";
import {Subscription} from "rxjs";
import {Title} from "@angular/platform-browser";
import {ApiService} from "../../services/api.service";
import {ActivatedRoute, Router} from "@angular/router";
import {CartService} from "../../services/cart.service";

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit, OnDestroy, AfterViewInit {
  product!: Product;
  bestProducts: Product[] = [];

  @ViewChild('imgSlider') imgSlider!: ElementRef;

  private subscription!: Subscription;

  public imageToShow: number = 1;

  public constructor(private cart: CartService, private title: Title, private api: ApiService, private route: ActivatedRoute, private router: Router, private elementRef: ElementRef) {
  }

  public ngOnInit(): void {
    this.api.getBestProducts()
      .then(products => this.bestProducts = products)
      .catch(() => this.bestProducts = []);
    this.subscription = this.route.params.subscribe(params => {
      this.api.getProduct(Number(params['id']))
        .then((product: Product) => {
          this.product = product;
          this.title.setTitle(`${product.name} - Tech & Buy`);
        })
        .catch(() => this.router.navigate(['/']));
    });
  }

  public addToCart(): void {
    this.product.quantity = 1;
    this.cart.addProductToCart(this.product);
    this.router.navigate(['/cart']);
  }

  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  public ngAfterViewInit(): void {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = 'white';
  }

  public next(): void {
    this.imageToShow++;
    if (this.imageToShow > 3) {
      this.imageToShow = 1;
    }
    this.updateSlider();
  }

  public prev(): void {
    this.imageToShow--;
    if (this.imageToShow < 1) {
      this.imageToShow = 3;
    }
    this.updateSlider();
  }

  public goTo(n: number): void {
    this.imageToShow = n;
    this.updateSlider();
  }

  private updateSlider(): void {
    this.imgSlider.nativeElement.style.transform = `translateX(-${(this.imageToShow - 1) * 100}%)`;
  }
}
