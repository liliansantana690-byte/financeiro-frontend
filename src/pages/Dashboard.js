import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Dashboard({ usuarioId }) {
    const [transacoes, setTransacoes] = useState([]);
    const [parcelas, setParcelas] = useState([]);
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');
    const [tipo, setTipo] = useState('saida');
    const [parcelado, setParcelado] = useState(false);
    const [totalParcelas, setTotalParcelas] = useState(2);
    const [dataVencimento, setDataVencimento] = useState('');

    useEffect(function() {
        carregarDados();
    }, []);

    async function carregarDados() {
        const t = await api.get('/transacoes/' + usuarioId);
        const p = await api.get('/transacoes/' + usuarioId + '/parcelas/pendentes');
        setTransacoes(t.data);
        setParcelas(p.data);
    }

    async function conectarBanco() {
        try {
            const res = await api.post('/pluggy/connect-token', { usuario_id: usuarioId });
            alert('Token gerado com sucesso! Pluggy conectado.');
            console.log(res.data.token);
        } catch (err) {
            alert('Erro ao conectar banco: ' + err.message);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        await api.post('/transacoes', {
            usuario_id: usuarioId,
            categoria_id: 3,
            descricao: descricao,
            valor: parseFloat(valor),
            tipo: tipo,
            parcelado: parcelado,
            total_parcelas: parcelado ? totalParcelas : 1,
            data_vencimento: dataVencimento || null
        });
        setDescricao('');
        setValor('');
        setParcelado(false);
        setDataVencimento('');
        carregarDados();
    }

    var totalEntradas = transacoes.filter(function(t) { return t.tipo === 'entrada'; }).reduce(function(a, t) { return a + parseFloat(t.valor); }, 0);
    var totalSaidas = transacoes.filter(function(t) { return t.tipo === 'saida'; }).reduce(function(a, t) { return a + parseFloat(t.valor); }, 0);

    return (
        <div style={styles.container}>
            <h2 style={styles.titulo}>Financeiro SaaS</h2>

            <button onClick={conectarBanco} style={styles.botaoPluggy}>
                Conectar Conta Bancaria
            </button>

            <div style={styles.cards}>
                <div style={Object.assign({}, styles.card, {background: '#16a34a'})}>
                    <p style={styles.cardLabel}>Entradas</p>
                    <p style={styles.cardValor}>R$ {totalEntradas.toFixed(2)}</p>
                </div>
                <div style={Object.assign({}, styles.card, {background: '#dc2626'})}>
                    <p style={styles.cardLabel}>Saidas</p>
                    <p style={styles.cardValor}>R$ {totalSaidas.toFixed(2)}</p>
                </div>
                <div style={Object.assign({}, styles.card, {background: '#6366f1'})}>
                    <p style={styles.cardLabel}>Saldo</p>
                    <p style={styles.cardValor}>R$ {(totalEntradas - totalSaidas).toFixed(2)}</p>
                </div>
            </div>

            <div style={styles.form}>
                <h3 style={styles.subtitulo}>Nova Transacao</h3>
                <form onSubmit={handleSubmit}>
                    <input style={styles.input} placeholder="Descricao" value={descricao} onChange={function(e) { setDescricao(e.target.value); }} />
                    <input style={styles.input} placeholder="Valor" type="number" value={valor} onChange={function(e) { setValor(e.target.value); }} />
                    <select style={styles.input} value={tipo} onChange={function(e) { setTipo(e.target.value); }}>
                        <option value="saida">Saida</option>
                        <option value="entrada">Entrada</option>
                    </select>
                    <label style={styles.label}>
                        <input type="checkbox" checked={parcelado} onChange={function(e) { setParcelado(e.target.checked); }} /> Parcelado
                    </label>
                    {parcelado && (
                        <div>
                            <input style={styles.input} placeholder="No de parcelas" type="number" value={totalParcelas} onChange={function(e) { setTotalParcelas(parseInt(e.target.value)); }} />
                            <input style={styles.input} type="date" value={dataVencimento} onChange={function(e) { setDataVencimento(e.target.value); }} />
                        </div>
                    )}
                    <button style={styles.botao} type="submit">Adicionar</button>
                </form>
            </div>

            {parcelas.length > 0 && (
                <div style={styles.secao}>
                    <h3 style={styles.subtitulo}>Parcelas Vencendo em Breve</h3>
                    {parcelas.map(function(p) {
                        return (
                            <div key={p.id} style={styles.item}>
                                <span>{p.descricao} - Parcela {p.numero_parcela}/{p.total_parcelas}</span>
                                <span>R$ {parseFloat(p.valor).toFixed(2)}</span>
                            </div>
                        );
                    })}
                </div>
            )}

            <div style={styles.secao}>
                <h3 style={styles.subtitulo}>Transacoes</h3>
                {transacoes.map(function(t) {
                    return (
                        <div key={t.id} style={styles.item}>
                            <span>{t.descricao} {t.parcelado ? '(' + t.total_parcelas + 'x)' : ''}</span>
                            <span>R$ {parseFloat(t.valor).toFixed(2)}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

var styles = {
    container: { maxWidth: '800px', margin: '0 auto', padding: '24px', background: '#0f172a', minHeight: '100vh', color: '#f8fafc' },
    titulo: { textAlign: 'center', marginBottom: '24px' },
    subtitulo: { color: '#94a3b8', marginBottom: '12px' },
    botaoPluggy: { padding: '12px 24px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', marginBottom: '24px', display: 'block' },
    cards: { display: 'flex', gap: '16px', marginBottom: '24px' },
    card: { flex: 1, padding: '16px', borderRadius: '12px', textAlign: 'center' },
    cardLabel: { margin: 0, fontSize: '13px', color: '#fff', opacity: 0.8 },
    cardValor: { margin: '8px 0 0', fontSize: '22px', fontWeight: 'bold', color: '#fff' },
    form: { background: '#1e293b', padding: '24px', borderRadius: '12px', marginBottom: '24px' },
    input: { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: 'none', background: '#334155', color: '#f8fafc', fontSize: '14px', boxSizing: 'border-box' },
    botao: { width: '100%', padding: '12px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' },
    label: { display: 'block', marginBottom: '10px', color: '#94a3b8' },
    secao: { background: '#1e293b', padding: '24px', borderRadius: '12px', marginBottom: '24px' },
    item: { display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#334155', borderRadius: '8px', marginBottom: '8px' }
};

export default Dashboard;