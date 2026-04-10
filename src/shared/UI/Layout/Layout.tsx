import React, { type FC, useState } from "react";
import Loader from "../Loader/Loader.tsx";
import Navbar from "../NavBar/Navbar.tsx";

interface IProps {
    Component: FC
}

const Layout:React.FC<IProps> = ({Component}) => {
    const [isLoaded] = useState(false);
    return (
        <>
            {
                isLoaded ?
                <>
                    <Navbar/>
                    <Component/>
                </>
                    :
                <Loader/>
            }
        </>
    );
};

export default Layout;