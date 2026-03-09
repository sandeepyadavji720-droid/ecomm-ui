import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  categories:any[]=[];
  products:any[]=[];
  categoryId:any;

  cartItems:any[]=[];
  wishlistItems:any[]=[];

  totalCart=0;
  totalWishlist=0;
  totalAvailable=0;

  constructor(
    private http:HttpClient,
    private route:ActivatedRoute,
    private router:Router,
    private cd:ChangeDetectorRef
  ){}

  ngOnInit(){

    this.route.paramMap.subscribe(params=>{

      this.categoryId=Number(params.get('id'));

      if(this.categoryId){
        this.loadProducts(this.categoryId);
      }
      else{
        this.loadCategories();
      }

    });

    this.loadCart();
    this.loadWishlist();

  }

  // CATEGORY
  loadCategories(){

    this.http.get<any>('https://localhost:7238/api/AuthApi/GetCategories')
    .subscribe(res=>{
      this.categories=res;
      this.cd.detectChanges();  
    });

  }

  openCategory(id:number){
    this.router.navigate(['/user/products',id]);
  }

  // PRODUCTS
  loadProducts(id:number){

    this.http.get<any>('https://localhost:7238/api/AuthApi/GetProductsByCategory/'+id)
    .subscribe(res=>{
      this.products=res || [];
      this.totalAvailable=this.products.length;
      this.cd.detectChanges();  
    });

  }

  // CART
  addToCart(name:any,price:any){

    let cart=JSON.parse(localStorage.getItem('cartItems')||'[]');

    let item=cart.find((x:any)=>x.name==name);

    if(item) item.qty++;
    else cart.push({name:name,price:price,qty:1});

    localStorage.setItem('cartItems',JSON.stringify(cart));

    this.loadCart();

  }

  loadCart(){

    this.cartItems=JSON.parse(localStorage.getItem('cartItems')||'[]');

    this.totalCart=0;

    this.cartItems.forEach(x=>{
      this.totalCart+=x.qty;
      this.cd.detectChanges();  
    });

  }

  increaseQty(name:any){

    let cart=JSON.parse(localStorage.getItem('cartItems')||'[]');

    let item=cart.find((x:any)=>x.name==name);

    item.qty++;

    localStorage.setItem('cartItems',JSON.stringify(cart));

    this.loadCart();

  }

  decreaseQty(name:any){

    let cart=JSON.parse(localStorage.getItem('cartItems')||'[]');

    let item=cart.find((x:any)=>x.name==name);

    item.qty--;

    if(item.qty<=0)
      cart=cart.filter((x:any)=>x.name!=name);

    localStorage.setItem('cartItems',JSON.stringify(cart));

    this.loadCart();

  }

  removeProduct(name:any){

    let cart=JSON.parse(localStorage.getItem('cartItems')||'[]');

    cart=cart.filter((x:any)=>x.name!=name);

    localStorage.setItem('cartItems',JSON.stringify(cart));

    this.loadCart();

  }

  // WISHLIST
  addToWishlist(name:any,price:any,image:any){

    let wishlist=JSON.parse(localStorage.getItem('wishlistItems')||'[]');

    if(!wishlist.find((x:any)=>x.name==name)){
      wishlist.push({name:name,price:price,image:image});
    }

    localStorage.setItem('wishlistItems',JSON.stringify(wishlist));

    this.loadWishlist();

  }

  loadWishlist(){

    this.wishlistItems=JSON.parse(localStorage.getItem('wishlistItems')||'[]');

    this.totalWishlist=this.wishlistItems.length;

  }

  removeWishlist(name:any){

    let wishlist=JSON.parse(localStorage.getItem('wishlistItems')||'[]');

    wishlist=wishlist.filter((x:any)=>x.name!=name);

    localStorage.setItem('wishlistItems',JSON.stringify(wishlist));

    this.loadWishlist();

  }

}