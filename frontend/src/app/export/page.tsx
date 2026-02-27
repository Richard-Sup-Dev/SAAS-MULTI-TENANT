"use client";
import { useState } from "react";
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { Box, Typography, Paper, Button, Alert, CircularProgress, Snackbar } from '@mui/material';

export default function ExportPage() {
  useAuthRedirect();
  const [data, setData] = useState('');
  const [type, setType] = useState<'users'|'clients'>('users');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [snackOpen, setSnackOpen] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  async function handleExport() {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4000/differentials/export/${type}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setData(await res.text());
        setSuccess('Exportação realizada!');
      } else {
        setError('Erro ao exportar dados');
      }
    } finally {
      setLoading(false);
      setSnackOpen(true);
    }
  }

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>Exportação de Dados</Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <Button variant="contained" onClick={() => { setType('users'); handleExport(); }} disabled={loading} sx={{ mr: 2 }}>Exportar Usuários</Button>
        <Button variant="contained" onClick={() => { setType('clients'); handleExport(); }} disabled={loading}>Exportar Clientes</Button>
      </Paper>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      {data && (
        <Paper sx={{ p: 2, mt: 2 }}>
          <Typography variant="subtitle1">Resultado:</Typography>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{data}</pre>
        </Paper>
      )}
      <Snackbar open={snackOpen} autoHideDuration={4000} onClose={() => setSnackOpen(false)}>
        {error && error.length > 0 ? (
          <Alert severity="error"><span>{error}</span></Alert>
        ) : success && success.length > 0 ? (
          <Alert severity="success"><span>{success}</span></Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
}
