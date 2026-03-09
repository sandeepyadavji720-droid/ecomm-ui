import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import Chart from 'chart.js/auto';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})

export class Dashboard implements OnInit, AfterViewInit {

  allCategories:any[] = [];
  filteredCategories:any[] = [];
  categoryChart:any;

  constructor(private http:HttpClient, private router:Router, private cd:ChangeDetectorRef){}

  ngOnInit(): void {

    this.loadCategories();


  }

  ngAfterViewInit(): void {

    this.renderCharts();

  }

  loadCategories(){

    this.http.get<any>('https://localhost:7238/api/AuthApi/GetCategories')
    .subscribe(res=>{

      this.allCategories = res;
      this.filteredCategories = res;

      this.updateCategoryChart(res);
      this.cd.detectChanges();

    })

  }

  searchCategory(event:any){

    const query = event.target.value.toLowerCase();

    const filtered = this.allCategories.filter(c =>
      c.categoryName.toLowerCase().includes(query)
    );

    this.filteredCategories = filtered;

    this.updateCategoryChart(filtered);
    this.cd.detectChanges();

  }

  openCategory(id:number){
  this.router.navigate(['/admin/product', id]);
}

  deleteCategory(id:number){

    Swal.fire({
      title:'Are you sure?',
      text:'This category will be permanently deleted!',
      icon:'warning',
      showCancelButton:true,
      confirmButtonColor:'#d33',
      confirmButtonText:'Yes, delete it!'
    }).then((result)=>{

      if(result.isConfirmed){

        this.http.post('https://localhost:7238/api/AuthApi/DeleteCategory',{id:id},{withCredentials:true})
        .subscribe(()=>{

          Swal.fire({
            icon:'success',
            title:'Deleted Successfully!',
            timer:1500,
            showConfirmButton:false
          });

          this.loadCategories();

        })

      }

    })

  }
editCategory(id:number,name:string,image:string){

Swal.fire({
title:'Edit Category',
html:`
<input type="text" id="catName" class="swal2-input" value="${name}">
<input type="file" id="catImage" class="swal2-file">

<img id="previewImg"
src="https://localhost:7238/${image}"
style="width:100px;height:100px;margin-top:10px;border-radius:10px;">
`,
showCancelButton:true,
confirmButtonText:'Update',
didOpen:()=>{

const fileInput=document.getElementById("catImage") as HTMLInputElement;

fileInput.addEventListener("change",function(){

const file=fileInput.files?.[0];
if(!file) return;

const reader=new FileReader();

reader.onload=function(e){
(document.getElementById("previewImg") as HTMLImageElement).src =
e.target?.result as string;
};

reader.readAsDataURL(file);

});

}
}).then(result=>{

if(result.isConfirmed){

const newName=(document.getElementById("catName") as HTMLInputElement).value;
const file=(document.getElementById("catImage") as HTMLInputElement).files?.[0];

const formData=new FormData();
formData.append("categoryId",id.toString());
formData.append("categoryName",newName);

if(file){
  formData.append("image",file);
}
else{
  formData.append("imagepath",image); // 🔥 existing image
}

this.http.post(
'https://localhost:7238/api/AuthApi/UpdateCategory',
formData,
{withCredentials:true}
)
.subscribe(()=>{

Swal.fire({
icon:'success',
title:'Updated Successfully!',
timer:1500,
showConfirmButton:false
});

this.loadCategories();

});

}

});

}

  renderCharts(){

    new Chart("salesChart", {
      type:'bar',
      data:{
        labels:['Jan','Feb','Mar','Apr','May','Jun'],
        datasets:[{
          label:'Sales',
          data:[120,150,170,140,180,200],
          backgroundColor:'rgba(54,162,235,0.5)',
          borderColor:'rgba(54,162,235,1)',
          borderWidth:1
        }]
      }
    });

    new Chart("usersChart", {
      type:'doughnut',
      data:{
        labels:['Active','Inactive','Pending'],
        datasets:[{
          data:[50,30,20],
          backgroundColor:[
            'rgba(75,192,192,0.7)',
            'rgba(255,99,132,0.7)',
            'rgba(255,206,86,0.7)'
          ]
        }]
      }
    });

    this.categoryChart = new Chart("categoryChart", {
      type:'pie',
      data:{
        labels:[],
        datasets:[{
          label:'Products',
          data:[],
          backgroundColor:[]
        }]
      }
    });

  }

  updateCategoryChart(categories:any[]){

    if(!this.categoryChart) return;

    const labels = categories.map(c=>c.categoryName);
    const data = categories.map(()=>Math.floor(Math.random()*50)+5);
    const colors = labels.map(()=>`hsl(${Math.floor(Math.random()*360)},70%,60%)`);

    this.categoryChart.data.labels = labels;
    this.categoryChart.data.datasets[0].data = data;
    this.categoryChart.data.datasets[0].backgroundColor = colors;

    this.categoryChart.update();

  }

}