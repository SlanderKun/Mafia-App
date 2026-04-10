import { motion } from 'framer-motion';
import s from './styles.module.css';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = (props: Props) => {
  return (
    <motion.input
      whileFocus={{ scale: 1.02 }}
      className={s.input}
      {...props}
    />
  );
};