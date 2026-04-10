import React from "react";
import logo from "../../../shared/assets/png/mafiaLogo.png"
import styles from "./styles.module.css";

type Props = {
  src?: string;
};

const LoginLogo: React.FC<Props> = () => {
  return (
    <div className={styles.logoWrapper}>
      <img src={logo} alt="logo" />
    </div>
  );
};

export default LoginLogo;

