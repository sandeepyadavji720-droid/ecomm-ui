import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import Chart from 'chart.js/auto';
import { ChangeDetectorRef } from '@angular/core';

declare var bootstrap:any;

@Component({
selector:'app-product',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./product.html',
styleUrls:['./product.css']
})
export class Product implements OnInit{

categoryId:any;
products:any[]=[];

priceChart:any;
priceRangeChart:any;

editProduct:any={};
previewUrl:any=null;

apiUrl="https://localhost:7238";

constructor(
private route:ActivatedRoute,
private http:HttpClient,
private cd:ChangeDetectorRef
){}

ngOnInit(){

this.categoryId=this.route.snapshot.paramMap.get('id');

this.loadProducts();

}

loadProducts(){

this.http.get<any[]>(this.apiUrl+'/api/AuthApi/GetProductsByCategory/'+this.categoryId)
.subscribe(res=>{

this.products = res;

this.cd.detectChanges();

setTimeout(()=>{
this.renderCharts(this.products);
},100);

})

}

deleteProduct(id:number){

Swal.fire({
title:'Are you sure?',
text:'This product will be permanently deleted!',
icon:'warning',
showCancelButton:true,
confirmButtonColor:'#d33'
}).then(result=>{

if(result.isConfirmed){

this.http.post(this.apiUrl+'/api/AuthApi/DeleteProduct/'+id,{},{withCredentials:true})
.subscribe(()=>{

Swal.fire({
icon:'success',
title:'Deleted Successfully!',
timer:1500,
showConfirmButton:false
});

this.loadProducts();

})

}

})

}

openEditModal(id:number){

this.http.get<any>(this.apiUrl+'/api/AuthApi/GetProductById/'+id)
.subscribe(res=>{

this.editProduct = {...res};   // ⭐ important
this.previewUrl = null;

this.cd.detectChanges();      // ⭐ force UI update

setTimeout(()=>{

const modalElement = document.getElementById("editModal");

const modal = new bootstrap.Modal(modalElement);

modal.show();

},100);

})

}

previewImage(event:any){

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=(e:any)=>{
this.previewUrl=e.target.result;
}

reader.readAsDataURL(file);

}

updateProduct(){

const formData=new FormData();

formData.append("product_id",this.editProduct.product_id);
formData.append("ProductName",this.editProduct.productname);
formData.append("Price",this.editProduct.price);
formData.append("CategoryId",this.categoryId);

const file=(document.getElementById("editImage") as HTMLInputElement).files?.[0];

if(file){
formData.append("Image",file);
}else{
formData.append("ImagePath",this.editProduct.imagepath);
}

this.http.post(this.apiUrl+'/api/AuthApi/UpdateProduct',formData,{withCredentials:true})
.subscribe(()=>{

Swal.fire({
icon:'success',
title:'Updated Successfully!',
timer:1500,
showConfirmButton:false
});

const modal=bootstrap.Modal.getInstance(document.getElementById("editModal"));
modal.hide();

this.loadProducts();

})

}

renderCharts(products:any[]){

const labels=products.map(p=>p.productname);
const data=products.map(p=>p.price);
const colors=products.map(()=>`hsl(${Math.random()*360},70%,60%)`);

if(this.priceChart){
this.priceChart.destroy();
}

this.priceChart=new Chart("priceChart",{
type:'bar',
data:{
labels:labels,
datasets:[{
label:'Price (₹)',
data:data,
backgroundColor:colors
}]
}
});

const priceRanges={Low:0,Medium:0,High:0};

products.forEach(p=>{
if(p.price<500) priceRanges.Low++;
else if(p.price<2000) priceRanges.Medium++;
else priceRanges.High++;
});

if(this.priceRangeChart){
this.priceRangeChart.destroy();
}

this.priceRangeChart=new Chart("priceRangeChart",{
type:'pie',
data:{
labels:Object.keys(priceRanges),
datasets:[{
data:Object.values(priceRanges),
backgroundColor:[
'rgba(75,192,192,0.7)',
'rgba(255,206,86,0.7)',
'rgba(255,99,132,0.7)'
]
}]
}
});

}

}