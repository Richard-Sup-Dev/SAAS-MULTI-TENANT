"use client";
import { useState } from "react";
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { Box, Typography, Paper, TextField, Button, Alert, CircularProgress, Snackbar } from '@mui/material';

export default function NotificationsPage() {
  useAuthRedirect();
  const [userId, setUserId] = useState('');
  const [type, setType] = useState('INAPP');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [snackOpen, setSnackOpen] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/differentials/notifications/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ userId, type, message })
      });
      if (res.ok) {
        setSuccess('Notificação enviada!');
        setUserId('');
        setMessage('');
      } else {
        setError('Erro ao enviar notificação');
      }
    } finally {
      setLoading(false);
      setSnackOpen(true);
    }
  }

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>Notificações</Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <form onSubmit={handleSend} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField label="ID do Usuário" value={userId} onChange={e => setUserId(e.target.value)} required size="small" sx={{ flex: 1 }} />
          <TextField label="Tipo" value={type} onChange={e => setType(e.target.value)} size="small" sx={{ width: 120 }} />
          <TextField label="Mensagem" value={message} onChange={e => setMessage(e.target.value)} required size="small" sx={{ flex: 2 }} />
          <Button type="submit" variant="contained" disabled={loading}>Enviar</Button>
        </form>
      </Paper>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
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
