import React from "react";
import { Button } from "@mui/material";
import styles from "./styles.module.css";

type Props = {
  disabled?: boolean;
};

const LoginSubmitButton: React.FC<Props> = ({ disabled }) => {
  return (
    <Button
      type="submit"
      disabled={disabled}
      variant="text"

    >
      LOGIN
    </Button>
  );
};

export default LoginSubmitButton;

