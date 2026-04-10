import styles from "../../../pages/LoginPage/styles.module.css";
import {Controller, useForm} from "react-hook-form";
import {Button, IconButton, InputAdornment, TextField} from "@mui/material";

type LoginFormValues = {
    login: string;
    password: string;
};

const LoginForm = () => {
    const { handleSubmit, control,
    } = useForm<LoginFormValues>({
        defaultValues: {
            login: "",
            password: "",
        },
    });

    const onSubmit = (values: LoginFormValues) => {
        // TODO: здесь будем вызывать AuthStore.login(login, password)
        console.log(values);
    };


    return (
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.inputs}>
                <Controller
                    control={control}
                    name="login"
                    render={({ field }) => (
                        <TextField
                            {...field}
                            placeholder="Login"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderLeft: '2px solid #8E8E8E',
                                    borderBottom: '2px solid #8E8E8E',
                                    borderRadius: 0,
                                    height: '50px',
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    border: 'none',
                                },
                                '& .MuiInputBase-input': {
                                    color: '#9E9E9E',
                                    paddingRight: '83px',
                                    height: '50px',
                                    boxSizing: 'border-box',
                                },
                            }}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment
                                            position="end"
                                            sx={{
                                                m: 0,
                                                width: '83px',
                                                height: '50px',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <IconButton
                                                edge="end"
                                                type="button"
                                                onClick={() => field.onChange("")}
                                                sx={{
                                                    color: '#FFFFFF',
                                                    width: '83px',
                                                    height: '50px',
                                                    borderRadius: 0,
                                                    border: '2px solid #8E8E8E',
                                                }}
                                            >
                                                x
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="password"
                    render={({ field }) => (
                        <TextField
                            {...field}
                            placeholder="Password"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderLeft: '2px solid #8E8E8E',
                                    borderBottom: '2px solid #8E8E8E',
                                    borderRadius: 0,
                                    height: '50px',
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    border: 'none',
                                },
                                '& .MuiInputBase-input': {
                                    color: '#9E9E9E',
                                    paddingRight: '83px',
                                    height: '50px',
                                    boxSizing: 'border-box',
                                },
                            }}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment
                                            position="end"
                                            sx={{
                                                m: 0,
                                                width: '83px',
                                                height: '50px',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <IconButton
                                                edge="end"
                                                type="button"
                                                onClick={() => field.onChange("")}
                                                sx={{
                                                    color: '#FFFFFF',
                                                    width: '83px',
                                                    height: '50px',
                                                    borderRadius: 0,
                                                    border: '2px solid #8E8E8E',
                                                }}
                                            >
                                                x
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                    )}
                />
            </div>
            <div>
                <Button
                    sx={{
                        width: "100%",
                        height: "60px",
                        color: "#FFFFFF",
                        borderLeft: "1px solid #FFFFFF",
                        borderRight: "1px solid #FFFFFF",
                        borderRadius: 0,
                        textTransform: "uppercase",
                        "& .MuiTouchRipple-root": {
                            color: "#FFFFFF",
                        },
                    }}
                >
                    Login
                </Button>
            </div>
        </form>
    );
};

export default LoginForm;