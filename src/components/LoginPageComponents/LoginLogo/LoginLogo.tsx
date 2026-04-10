import mafiaLogo from '../../../shared/assets/png/mafiaLogo.png';
import s from './styles.module.css';

export const LoginLogo = () => {
  return (
    <div className={s.container}>
      <img src={mafiaLogo} alt="Mafia Logo" className={s.logo} />
      <h1 className={s.title}>ВХОД</h1>
    </div>
  );
};