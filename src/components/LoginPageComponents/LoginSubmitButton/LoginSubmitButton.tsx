import { Button } from '../../../shared/UI/Button/Button';
import s from './styles.module.css';

interface Props {
  onClick?: () => void;
  text: string;
}

export const LoginSubmitButton = ({ onClick, text }: Props) => {
  return (
    <div className={s.container}>
      <Button onClick={onClick}>{text}</Button>
    </div>
  );
};