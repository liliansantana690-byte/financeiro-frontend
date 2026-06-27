import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
    const [usuarioId, setUsuarioId] = useState(null);

    return usuarioId 
        ? <Dashboard usuarioId={usuarioId} />
        : <Login onLogin={setUsuarioId} />;
}

export default App;