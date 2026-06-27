import React, { useState } from 'react';
import api from '../services/api';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');

    async function handleLogin(e) {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { email, senha });
            onLogin(res.data.usuario_id);
        } catch (err) {
            setErro('Email ou senha incorretos');
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.titulo}>💰 Financeiro SaaS</h2>
                <form onSubmit={handleLogin}>
                    <input
                        style={styles.input}
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        style={styles.input}
                        type="password"
                        placeholder="Senha"
                        value={senha}
                        onChange={e => setSenha(e.target.value)}
                    />
                    {erro && <p style={styles.erro}>{erro}</p>}
                    <button style={styles.botao} type="submit">Entrar</button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#0f172a' },
    card: { background: '#1e293b', padding: '40px', borderRadius: '12px', width: '360px' },
    titulo: { color: '#f8fafc', textAlign: 'center', marginBottom: '24px' },
    input: { width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '8px', border: 'none', background: '#334155', color: '#f8fafc', fontSize: '14px', boxSizing: 'border-box' },
    botao: { width: '100%', padding: '12px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' },
    erro: { color: '#ef4444', fontSize: '13px', marginBottom: '8px' }
};

export default Login;