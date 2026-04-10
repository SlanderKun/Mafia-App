import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LoginLogo } from '../LoginLogo/LoginLogo';
import { LoginInput } from '../LoginInput/LoginInput';
import { LoginSubmitButton } from '../LoginSubmitButton/LoginSubmitButton';
import { authApi } from '../../../shared/api/auth';

export const LoginForm = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError(null);
    try {
      const data = await authApi.login({ login, password });

      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('role', data.role);

      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{ width: '100%' }}
    >
      <LoginLogo />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <LoginInput
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />
        <LoginInput
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {error && (
        <p style={{ color: 'var(--crimson)', fontSize: '12px', textAlign: 'center', margin: '10px 0' }}>
          {error}
        </p>
      )}

      <LoginSubmitButton text="ВОЙТИ" onClick={handleLogin} />

    </motion.div>
  );
};