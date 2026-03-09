import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
selector:'app-add-product',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./add-product.html'
})
export class AddProduct implements OnInit{

productname:any="";
price:any="";
categoryId:any="";
image:any;

categories:any[]=[];

showSuccess=false;

@ViewChild("formCard") formCard!:ElementRef;

constructor(private http:HttpClient){}

ngOnInit(){
this.loadCategories();
}

loadCategories(){

this.http.get<any>('https://localhost:7238/api/AuthApi/GetCategories')
.subscribe(res=>{
this.categories=res;
})

}

onFileSelect(event:any){
this.image=event.target.files[0];
}

saveProduct(){

const formData=new FormData();

formData.append("productname",this.productname);
formData.append("price",this.price);
formData.append("categoryId",this.categoryId);
formData.append("image",this.image);

this.http.post(
'https://localhost:7238/api/AuthApi/AddProduct',
formData,
{withCredentials:true}
)
.subscribe({

next:(res)=>{

Swal.fire({
icon:'success',
title:'Product Added!',
text:'Product saved successfully',
timer:1500,
showConfirmButton:false
})

setTimeout(()=>{

const card=this.formCard.nativeElement;

card.style.transition="all 0.6s";
card.style.transform="translateY(-50px)";
card.style.opacity="0";

this.showSuccess=true;

},1200)

},

error:(err)=>{

Swal.fire({
icon:'error',
title:'Error!',
text:'Failed to save product'
})

}

})

}

addAnother(){

this.productname="";
this.price="";
this.categoryId="";
this.image=null;

this.showSuccess=false;

const card=this.formCard.nativeElement;

card.style.transform="translateY(0px)";
card.style.opacity="1";

}

}