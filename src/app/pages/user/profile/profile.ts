import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import Swal from 'sweetalert2';

declare var bootstrap:any;

@Component({
selector:'app-profile',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./profile.html',
styleUrls:['./profile.css']
})
export class Profile implements OnInit{

api="https://localhost:7238/api/AuthApi";

user:any={};
editUser:any={};

constructor(private http:HttpClient, private cd:ChangeDetectorRef){}

ngOnInit(){
this.loadProfile();
}

loadProfile(){

this.http.get<any>(
this.api+'/GetProfile',
{withCredentials:true}
).subscribe(res=>{

this.user=res;
 this.cd.detectChanges();  

});

}

openEdit(){

this.editUser={...this.user};

const modal=new bootstrap.Modal(
document.getElementById("editModal")
);

modal.show();

}

updateUser(){

this.http.post(
this.api+'/UpdateProfile',
this.editUser,
{
  headers:{'Content-Type':'application/json'},
withCredentials:true}
).subscribe(()=>{

Swal.fire({
icon:'success',
title:'Updated!',
text:'Profile updated successfully',
timer:1500,
showConfirmButton:false
});

this.user={...this.editUser};
 this.cd.detectChanges();  
const modal=bootstrap.Modal.getInstance(
document.getElementById("editModal")
);

modal.hide();

});

}

deleteUser(){

Swal.fire({
title:'Are you sure?',
text:"You won't be able to recover this account!",
icon:'warning',
showCancelButton:true,
confirmButtonColor:'#d33',
confirmButtonText:'Yes, delete it!'
}).then(res=>{

if(res.isConfirmed){

this.http.post(
this.api+'/DeleteProfile',
{},
{withCredentials:true}
).subscribe(()=>{

Swal.fire({
icon:'success',
title:'Deleted!',
text:'Your account has been deleted.',
timer:2000,
showConfirmButton:false
});

setTimeout(()=>{
window.location.href="/login";
},2000);

});

}

});

}

}