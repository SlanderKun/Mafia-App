import React from "react";
import styles from "./styles.module.css";
import LoginLogo from "../../components/LoginPageComponents/LoginLogo/LoginLogo";
import LoginForm from "../../components/LoginPageComponents/LoginForm/LoginForm.tsx";

const LoginPage: React.FC = () => {

  return (
    <div className={styles.pageWrapper}>
      <LoginLogo />
      <LoginForm />
    </div>
  );
};

export default LoginPage;