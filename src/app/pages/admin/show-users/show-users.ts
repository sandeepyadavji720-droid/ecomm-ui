import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

declare var bootstrap: any;

@Component({
  selector: 'app-show-users',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './show-users.html',
  styleUrl: './show-users.css'
})
export class ShowUsers implements OnInit {

  users: any[] = [];

  editUserData: any = {
    name: '',
    email: '',
    password: '',
    role: ''
  };

  constructor(private http: HttpClient, private cd: ChangeDetectorRef) { }

  ngOnInit() {
    this.loadUsers();
  }

  // ================= LOAD USERS =================

  loadUsers() {

    this.http.get<any>('https://localhost:7238/api/AuthApi/GetAllUsers',
      { withCredentials: true }
    ).subscribe({
      
      next: (res) => {
        this.users = res;
        this.cd.detectChanges();
      },

      error: () => {
        Swal.fire("Error", "Unable to load users", "error");
      }

    });

  }

  // ================= OPEN EDIT MODAL =================

  openEditModal(user: any) {

    this.editUserData = { ...user };

    const modal = new bootstrap.Modal(
      document.getElementById('editUserModal')
    );

    modal.show();
  }

  // ================= UPDATE USER =================

  updateUser() {

    this.http.post(
      'https://localhost:7238/api/AuthApi/UpdateUser',
      this.editUserData,
      { withCredentials: true }
    ).subscribe({

      next: () => {

        Swal.fire({
          icon: 'success',
          title: 'Updated!',
          text: 'User updated successfully',
          timer: 1500,
          showConfirmButton: false
        });

        bootstrap.Modal
          .getInstance(document.getElementById('editUserModal'))
          .hide();

        this.loadUsers();
      },

      error: () => {
        Swal.fire('Error', 'Update failed', 'error');
      }

    });

  }

  // ================= DELETE USER =================

  deleteUser(email: string) {

    Swal.fire({
      title: 'Are you sure?',
      text: "User will be permanently deleted!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete!'
    }).then((result) => {

      if (result.isConfirmed) {

        this.http.post(
          'https://localhost:7238/api/AuthApi/DeleteUser',
        JSON.stringify(email),
          {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true
          }
        ).subscribe({

          next: () => {

            Swal.fire({
              icon: 'success',
              title: 'Deleted!',
              timer: 1500,
              showConfirmButton: false
            });

            this.loadUsers();
          },

          error: () => {
            Swal.fire("Error", "Delete failed", "error");
          }

        });

      }

    });

  }

}