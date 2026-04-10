import { Box, IconButton, InputBase } from "@mui/material";
import React from "react";
import styles from "./styles.module.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  name: string;
  placeholder: string;
  type?: "text" | "password";
};

const LoginInput = React.forwardRef<HTMLInputElement, Props>(function LoginInput(
  { value, onChange, onBlur, name, placeholder, type = "text" },
  ref,
) {
  return (
    <Box className={styles.inputRow}>
      <InputBase
        inputRef={ref}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        type={type}
        placeholder={placeholder}
        classes={{ root: styles.inputRoot, input: styles.inputEl }}
      />
      <IconButton
        type="button"
        onClick={() => onChange("")}
        className={styles.clearButton}
        aria-label="clear"
      >
        <span className={styles.clearIcon} />
      </IconButton>
    </Box>
  );
});

export default LoginInput;

