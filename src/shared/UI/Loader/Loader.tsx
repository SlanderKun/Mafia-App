import React from 'react';
import s from './styles.module.css';
import {CircularProgress} from "@mui/material";
import mafiaLogo from "../../assets/png/mafiaLogo.png"

const Loader:React.FC = () => {
    return (
        <div className={s.loaderWrapper}>
            <div className={s.loaderImageWrapper}>
                <img src={mafiaLogo} alt={"Лого Мафии"}/>
            </div>
            <CircularProgress
                
                style={{color: "white"}}
            />
        </div>
    );
};

export default Loader;