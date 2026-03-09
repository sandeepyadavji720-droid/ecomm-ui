import { Routes } from '@angular/router';
import { HomeLayout } from './layout/home-layout/home-layout';
import { Login } from './pages/login/login';
import { Registration } from './pages/registration/registration';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { UserLayout } from './layout/user-layout/user-layout';
import { Products } from './pages/user/products/products';
export const routes: Routes = [
{
path:'user',
component:UserLayout,
children:[

{
path:'dashboard',
loadComponent:()=>import('./pages/user/dashboard/dashboard')
.then(m=>m.UserDashboard)
},
{
path:'profile',
loadComponent:()=>import('./pages/user/profile/profile')
.then(m=>m.Profile)
},

{
  path: 'products',
  loadComponent: () =>
    import('./pages/user/products/products').then(m => m.Products)
},

{
  path: 'products/:id',
  loadComponent: () =>
    import('./pages/user/products/products').then(m => m.Products)
},
{
path:'profile',
loadComponent:()=>import('./pages/user/profile/profile')
.then(m=>m.Profile)
}

]
},
{
path:'',
component:HomeLayout,
children:[

{
path:'login',
component:Login
},

{
path:'registration',
component:Registration
},

{
path:'',
redirectTo:'login',
pathMatch:'full'
}

]
},

{
path:'admin',
component:AdminLayout,
children:[

{
path:'dashboard',
component:Dashboard
},

{
path:'show-users',
loadComponent:()=>import('./pages/admin/show-users/show-users')
.then(m=>m.ShowUsers)
},

{
path:'add-category',
loadComponent:()=>import('./pages/admin/add-category/add-category')
.then(m=>m.AddCategory)
},

{
path:'add-product',
loadComponent:()=>import('./pages/admin/add-product/add-product')
.then(m=>m.AddProduct)
},

{
path:'product/:id',
loadComponent:()=>import('./admin/product/product')
.then(m=>m.Product)
}

]
}

];