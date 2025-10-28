import { Fragment } from "react/jsx-runtime";
import AllRoutes from "@/routes/Routes.tsx";
import AppWrapper from "./components/AppWrapper";

function App() {

    return (
        <>
            <Fragment>
                <AppWrapper>
                    <AllRoutes/>
                </AppWrapper>
            </Fragment>
        </>
    )
}

export default App
