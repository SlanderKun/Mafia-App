import React from "react";
import { Button } from "@mui/material";
import s from "./styles.module.css";

const Navbar: React.FC = () => {
    return (
        <nav className={s.navbarWrap}>
            <Button
                sx={{
                    height: 60,
                    padding: 0,
                    color: "#9E9E9E",
                    textTransform: "uppercase",
                    fontSize: 32,
                }}
            >
                Archive
            </Button>
            <div className={s.navbarImage}></div>
            <Button
                sx={{
                    height: 60,
                    padding: 0,
                    color: "#9E9E9E",
                    textTransform: "uppercase",
                    fontSize: 32,
                }}
            >
                Log out
            </Button>
        </nav>
    )
};

export default Navbar;
