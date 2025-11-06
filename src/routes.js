import { createWebHistory, createRouter } from "vue-router";
import Home from "./User/screens/Home.vue";
import detailproduct from "./User/components/detailproduct.vue";
import Header1 from "./User/components/Header1.vue";
import Layout from "./Admin/view/layout.vue";
import ProductIndex from "./Product/views/admin/products/partials/index.vue";
import ProductCreate from "./Product/views/admin/products/partials/create.vue";
import ProductEdit from "./Product/views/admin/products/partials/edit.vue";
import VariationIndex from "./Variation/index.vue";
import VariationCreate from "./Variation/create.vue";
import VariationEdit from "./Variation/edit.vue";
import BrandIndex from "./Brand/views/admin/brands/index.vue";
import BrandCreate from "./Brand/views/admin/brands/create.vue";
import BrandEdit from "./Brand/views/admin/brands/edit.vue";
import CategoryIndex from "./Category/index.vue";
import MediaIndex from "./Media/indext.vue";
import Dashboard from "./Dashboar/index.vue";
import CouponCreate from "./Coupons/create.vue";
import CouponIndex from "./Coupons/indext.vue";
// Reuse create component for edit if a separate edit component isn't available yet
const CouponEdit = CouponCreate


const routes = [
    {
        name: 'Home',
        component: Home,
        path: '/',
    },
    {
        name: 'detailproduct',
        component: detailproduct,
        path: '/detail/:id'
    },
    {
   
        name: 'Header1',
        component: Header1,
        path: '/header1',
    },
    {
        path: '/admin',
        component: Layout,
        children: [
            {
                name: 'admin.dashboard',
                component: Dashboard,
                path: '',
            },
            {
                name: 'admin.products.index',
                component: ProductIndex,
                path: 'products',
            },
            {
                name: 'admin.products.create',
                component: ProductCreate,
                path: 'products/create',
            },
            {
                name: 'admin.products.edit',
                component: ProductEdit,
                path: 'products/:id/edit',
            },
            {
                name: 'admin.variations.index',
                component: VariationIndex,
                path: 'variations',
            },
            {
                name: 'admin.variations.create',
                component: VariationCreate,
                path: 'variations/create',
            },
            {
                name: 'admin.variations.edit',
                component: VariationEdit,
                path: 'variations/:id/edit',
            },
            {
                name: 'admin.brands.index',
                component: BrandIndex,
                path: 'brands',
            },
            {
                name: 'admin.brands.create',
                component: BrandCreate,
                path: 'brands/create',
            },
            {
                name: 'admin.brands.edit',
                component: BrandEdit,
                path: 'brands/:id/edit',
            },
            {
                name: 'admin.coupons.index',
                component: CouponIndex,
                path: 'coupons',
            },
            {
                name: 'admin.coupons.create',
                component: CouponCreate,
                path: 'coupons/create',
            },
            {
                name: 'admin.coupons.edit',
                component: CouponEdit,
                path: 'coupons/:id/edit',
            },
            {
                name: 'admin.categories.index',
                component: CategoryIndex,
                path: 'categories',
            },
            {
                name: 'admin.media.index',
                component: MediaIndex,
                path: 'media',
            },
        ]
    },
];
const router = createRouter ({
    history:createWebHistory(),
    routes
});

export default router;
