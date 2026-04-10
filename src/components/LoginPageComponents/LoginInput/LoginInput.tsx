import { Input } from '../../../shared/UI/Input/Input';
import s from './styles.module.css';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const LoginInput = (props: Props) => {
  return (
    <div className={s.wrapper}>
      <Input {...props} />
    </div>
  );
};