import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './login.html'
})
export class Login {

  email:string='';
  password:string='';

  constructor(private http:HttpClient, private router:Router){}

  loginUser(){

    const data={
      email:this.email,
      password:this.password
    };

    this.http.post<any>('https://localhost:7238/api/AuthApi/Login',data,{withCredentials:true})
    .subscribe({
      next:(res)=>{

        Swal.fire({
          icon:'success',
          title:'Login Successful',
          text:'Welcome back!',
          timer:1500,
          showConfirmButton:false
        }).then(()=>{

          if(res.role.toLowerCase()==="admin"){
            this.router.navigate(['/admin/dashboard']);
          }
          else{
            this.router.navigate(['/user/dashboard']);
          }

        });

      },
      error:(err)=>{

        Swal.fire({
          icon:'error',
          title:'Login Failed',
          text:'Invalid Email or Password'
        });

      }
    });

  }

}