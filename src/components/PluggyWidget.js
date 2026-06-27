import React, { useEffect } from 'react';
import api from '../services/api';

function PluggyWidget({ usuarioId, onSuccess }) {

    async function abrirWidget() {
        const res = await api.post('/pluggy/connect-token', { usuario_id: usuarioId });
        const token = res.data.token;

        const script = document.createElement('script');
        script.src = 'https://cdn.pluggy.ai/pluggy-connect/v2/pluggy-connect.js';
        script.onload = () => {
            const pluggyConnect = new window.PluggyConnect({
                connectToken: token,
                onSuccess: (itemData) => {
                    console.log('Conta conectada:', itemData);
                    onSuccess(itemData.item.id);
                },
                onError: (err) => console.error('Erro Pluggy:', err)
            });
            pluggyConnect.init();
        };
        document.body.appendChild(script);
    }

    return (
        <button onClick={abrirWidget} style={styles.botao}>
            🏦 Conectar Conta Bancária
        </button>
    );
}

const styles = {
    botao: { padding: '12px 24px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', marginBottom: '16px' }
};

export default PluggyWidget;