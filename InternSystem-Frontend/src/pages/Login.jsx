import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/Auth/Login', { username, password });
      localStorage.setItem('user', JSON.stringify(response.data));  
      alert('Giriş Başarılı!');
      
      navigate('/dashboard');
      
    } catch (err) {
      setError('Kullanıcı adı veya şifre hatalı!');
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Stajyer Yönetim Sistemi</h2>
        <h3>Giriş Yap</h3>
        <form onSubmit={handleLogin}>
          <div style={styles.inputGroup}>
            <label>Kullanıcı Adı:</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label>Şifre:</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          {error && <p style={{color: 'red'}}>{error}</p>}
          <button type="submit" style={styles.button}>Giriş Yap</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f2f5'
  },
  card: {
    padding: '40px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', backgroundColor: 'white', textAlign: 'center', width: '300px'
  },
  inputGroup: {
    marginBottom: '15px', textAlign: 'left'
  },
  input: {
    width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ccc'
  },
  button: {
    width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px'
  }
};

export default Login;