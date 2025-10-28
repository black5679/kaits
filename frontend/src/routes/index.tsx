import {lazy} from 'react'
import {type RouteProps} from 'react-router'
import PrivateRoute from "./PrivateRoute";

// Auth
const AuthSignIn = lazy(() => import('@/views/auth/sign-in'))

// Orders
const Orders = lazy(() => import('@/views/orders'))
const OrderMaintenance = lazy(() => import('@/views/orders/order-maintenance'))

export interface RoutesProps {
    path: RouteProps["path"];
    name?: string;
    element?: RouteProps["element"];
    route?: any;
    exact?: boolean;
    icon?: string;
    header?: string;
    roles?: string[];
    children?: RoutesProps[];
}

const authRoutes: RoutesProps[] = [
    {path: '/auth/sign-in', element: <AuthSignIn/>}
]

const orderRoutes: RoutesProps[] = [
    {path: '/orders', element: <Orders/>, route: PrivateRoute},
    {path: '/orders/maintenance', element: <OrderMaintenance/>, route: PrivateRoute}
]

// flatten the list of all nested routes
const flattenRoutes = (routes: RoutesProps[]) => {
    let flatRoutes: RoutesProps[] = [];

    routes = routes || [];
    routes.forEach((item: RoutesProps) => {
        flatRoutes.push(item);

        if (typeof item.children !== "undefined") {
            flatRoutes = [...flatRoutes, ...flattenRoutes(item.children)];
        }
    });
    return flatRoutes;
};

// All routes
const authProtectedRoutes = orderRoutes;
const publicRoutes = [...authRoutes];

const authProtectedFlattenRoutes = flattenRoutes([...authProtectedRoutes]);
const publicProtectedFlattenRoutes = flattenRoutes([...publicRoutes]);
export {
    publicRoutes,
    authProtectedRoutes,
    authProtectedFlattenRoutes,
    publicProtectedFlattenRoutes,
};
