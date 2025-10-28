
import {Navigate, Route, Routes} from "react-router-dom";

// All layouts containers
import VerticalLayout from "@/layouts/VerticalLayout";

import {
    authProtectedFlattenRoutes,
    publicProtectedFlattenRoutes,
} from "./index";

import {useAuthContext} from "@/context/useAuthContext.tsx";
import React from "react";
import DefaultLayout from "../layouts/DefaultLayout";

type IRoutesProps = object

const AllRoutes = (props: IRoutesProps) => {

    const {isAuthenticated} = useAuthContext()

    const Layout = VerticalLayout;

    return (
        <React.Fragment>
            <Routes>
                <Route>
                    {publicProtectedFlattenRoutes.map((route, idx) => (
                        <Route
                            path={route.path}
                            element={
                                <DefaultLayout {...props}>
                                    {route.element}
                                </DefaultLayout>
                            }
                            key={idx}
                        />
                    ))}
                </Route>

                <Route>
                    {authProtectedFlattenRoutes.map((route, idx) => (
                        <Route
                            path={route.path}
                            element={
                                !isAuthenticated ? (
                                    <Navigate
                                        to={{
                                            pathname: "/auth/sign-in",
                                            search: "next=" + route.path,
                                        }}
                                    />
                                ) : (
                                    <Layout {...props}>{route.element}</Layout>
                                )
                            }
                            key={idx}
                        />
                    ))}
                </Route>
            </Routes>
        </React.Fragment>
    );
};

export default AllRoutes;
