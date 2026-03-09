import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
selector:'app-add-category',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./add-category.html'
})
export class AddCategory{

categoryname:any="";
image:any;

@ViewChild("formCard") formCard!:ElementRef;

constructor(private http:HttpClient){}

onFileSelect(event:any){
this.image=event.target.files[0];
}

saveCategory(){

const formData=new FormData();

formData.append("categoryname",this.categoryname);
formData.append("image",this.image);

this.http.post(
'https://localhost:7238/api/AuthApi/AddCategory',
formData,
{withCredentials:true}
).subscribe({

next:(res)=>{

Swal.fire({
icon:'success',
title:'Category Added!',
text:'Data saved successfully',
timer:2000,
showConfirmButton:false
})

this.categoryname="";
this.image=null;

setTimeout(()=>{

const card=this.formCard.nativeElement;
card.style.transition="all 0.6s";
card.style.transform="translateY(-50px)";
card.style.opacity="0";

},500)

},

error:(err)=>{

Swal.fire({
icon:'error',
title:'Error!',
text:'Failed to save category'
})

}

})

}

}