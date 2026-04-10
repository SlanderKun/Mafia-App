import { LoginForm } from '../../components/LoginPageComponents/LoginForm/LoginForm';
import s from './styles.module.css';

export const LoginPage = () => {
  return (
    <div className={s.wrapper}>
      <div className={s.card}>
        <LoginForm />
      </div>
    </div>
  );
};