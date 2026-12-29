import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit} from '@angular/core';
import {Category} from "../../models/category.model";
import {Title} from "@angular/platform-browser";
import {ApiService} from "../../services/api.service";
import {ActivatedRoute, Router} from "@angular/router";
import {Subscription} from "rxjs";
import {Product} from "../../models/product.model";

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit, OnDestroy, AfterViewInit {
  category!: Category;
  products: Product[] = [];

  private subscription!: Subscription;

  public constructor(private title: Title, private api: ApiService, private route: ActivatedRoute, private router: Router, private elementRef: ElementRef) {
  }

  public ngOnInit(): void {
    this.subscription = this.route.params.subscribe(params => {
      this.api.getCategory(Number(params['id']))
        .then((category: Category) => {
          this.category = category;
          this.title.setTitle(`${category.name} - Tech & Buy`);
          this.products = category.products;
        })
        .catch(() => this.router.navigate(['/']));
    });
  }

  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  public ngAfterViewInit(): void {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = 'white';
  }
}
