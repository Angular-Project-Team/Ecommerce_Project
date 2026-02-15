import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, computed, signal, inject } from '@angular/core';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';
import { CartItem } from '../../shared/models/cartItem';
import { ProductType } from '../../shared/models/productType';
import { CartViewItem } from '../../shared/models/cartViewItem';
import { RelatedProducts } from '../../shared/components/related-products/related-products';
import { Router } from '@angular/router';
import { Popup } from './components/popup/popup';
import { OrderService } from '../services/order-service';
import { Order, OrderItem } from '../../core/models/user.model';
import { AuthService } from '../../auth/services/authService';
import { switchMap } from 'rxjs/operators';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, Popup],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class Checkout implements OnInit, OnDestroy {
  private cartItems = signal<CartItem[]>([]);
  private products = signal<ProductType[]>([]);
  showPopup = signal(false);
  private popupTimer: ReturnType<typeof setTimeout> | null = null;

  items = computed<CartViewItem[]>(() =>
    this.cartItems()
      .map((item) => this.buildViewItem(item))
      .filter((item): item is CartViewItem => item !== null)
  );

  subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.lineTotal, 0)
  );

  shipping = computed(() => (this.items().length ? 10 : 0));

  total = computed(() => this.subtotal() + this.shipping());

  private authService = inject(AuthService);

  constructor(
    private cartService: CartService,
    private productService: ProductService,
    private orderService: OrderService,
    private router: Router
  ) { }

  ngOnDestroy() {
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
    }
  }

  ngOnInit() {
    this.productService.allProducts().subscribe({
      next: (products) => this.products.set(products),
      error: (err) => console.error(err),
    });
    this.refresh();
  }

  refresh() {
    this.cartService.getCart().subscribe({
      next: (items) => this.cartItems.set(items),
      error: (err) => console.error(err),
    });
  }

  private buildViewItem(item: CartItem): CartViewItem | null {
    const product = this.products().find((p) => p.id === item.productId);
    if (!product) return null;

    const price = Number(product.price) || 0;
    return {
      productId: item.productId,
      name: product.name,
      image: product.image,
      price,
      color: item.color,
      quantity: item.quantity,
      lineTotal: price * item.quantity,
      key: `${item.productId}-${item.color}`,
    };
  }

  remove(item: CartViewItem) {
    this.cartService.removeItem(item.productId, item.color).subscribe({
      next: () => this.refresh(),
      error: (err) => console.error(err),
    });
  }

  trackByKey(index: number, item: CartViewItem) {
    return item.key;
  }

  confirmOrder() {
    if (!this.items().length) return;

    const orderItems: OrderItem[] = this.items().map(item => ({
      productId: item.productId,
      productName: item.name,
      productImage: item.image,
      price: item.price,
      quantity: item.quantity,
      total: item.lineTotal
    }));

    const order: Order = {
      id: `ord-${Date.now()}`,
      userId: this.authService.getUserId(),
      items: orderItems,
      subtotal: this.subtotal(),
      tax: +(this.subtotal() * 0.1).toFixed(2),
      total: this.total(),
      status: 'processing',
      createdAt: new Date().toISOString()
    };

    this.orderService.createOrder(order).pipe(
      switchMap(() => this.cartService.clearCart())
    ).subscribe({
      next: () => {
        console.log('Order confirmed and cart cleared');
        this.showPopup.set(true);
        this.popupTimer = setTimeout(() => {
          this.closePopup();
        }, 3000);
        //  this.refresh();
      },
      error: (err) => console.error(err),
    });
  }

  closePopup() {
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
      this.popupTimer = null;
    }
    this.showPopup.set(false);
    this.router.navigate(['/home']);
  }
}
