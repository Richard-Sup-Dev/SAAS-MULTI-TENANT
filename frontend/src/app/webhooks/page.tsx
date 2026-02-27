"use client";
import { useEffect, useState } from "react";
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import {
  Box, Typography, Paper, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Snackbar, Alert, CircularProgress
} from '@mui/material';

export default function WebhooksPage() {
  useAuthRedirect();
  const [webhooks, setWebhooks] = useState<any[]>([]);
  const [url, setUrl] = useState('');
  const [event, setEvent] = useState('user.created');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [snackOpen, setSnackOpen] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    fetchWebhooks();
  }, []);

  async function fetchWebhooks() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:4000/differentials/webhooks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setWebhooks(await res.json());
      else setError('Erro ao buscar webhooks');
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/differentials/webhooks/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ url, event })
      });
      if (res.ok) {
        setSuccess('Webhook registrado com sucesso!');
        setUrl('');
        fetchWebhooks();
      } else {
        setError('Erro ao registrar webhook');
      }
    } finally {
      setLoading(false);
      setSnackOpen(true);
    }
  }

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>Webhooks</Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <form onSubmit={handleRegister} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField label="URL do Webhook" value={url} onChange={e => setUrl(e.target.value)} required size="small" sx={{ flex: 1 }} />
          <TextField label="Evento" value={event} onChange={e => setEvent(e.target.value)} size="small" sx={{ width: 180 }} />
          <Button type="submit" variant="contained" disabled={loading}>Registrar</Button>
        </form>
      </Paper>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>URL</TableCell>
            <TableCell>Evento</TableCell>
            <TableCell>Data de Criação</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {webhooks.map((wh) => (
            <TableRow key={wh.id}>
              <TableCell>{wh.url}</TableCell>
              <TableCell>{wh.event}</TableCell>
              <TableCell>{new Date(wh.createdAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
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
