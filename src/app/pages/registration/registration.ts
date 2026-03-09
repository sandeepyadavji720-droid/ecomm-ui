import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './registration.html'
})
export class Registration {

  name:string='';
  email:string='';
  password:string='';
  role:string='';

  constructor(private http:HttpClient){}

  registerUser(){

    const data={
      name:this.name,
      email:this.email,
      password:this.password,
      role:this.role
    };

    this.http.post('https://localhost:7238/api/AuthApi/Register',data)
    .subscribe({
      next:(res)=>{
       Swal.fire({
      icon:'success',
      title:'Registration Successful',
      timer:1500,
      showConfirmButton:false
})
this.name='';
this.email='';
this.password='';
this.role='';

      },
      error:(err)=>{
        Swal.fire({
          icon:'error',
          title:'Registration Failed',
          timer:1500,
          showConfirmButton:false
        });
      }
    });

  }

}