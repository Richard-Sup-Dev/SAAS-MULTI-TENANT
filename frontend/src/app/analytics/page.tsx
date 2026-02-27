"use client";
import { useEffect, useState } from "react";
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Alert, CircularProgress } from '@mui/material';

export default function AnalyticsPage() {
  useAuthRedirect();
  const [logins, setLogins] = useState<number|null>(null);
  const [tasksCompleted, setTasksCompleted] = useState<number|null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {
    setLoading(true);
    setError('');
    try {
      const res1 = await fetch('http://localhost:4000/differentials/analytics/logins', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res1.ok) setLogins((await res1.json()).count);
      else setError('Erro ao buscar analytics de logins');
      const res2 = await fetch('http://localhost:4000/differentials/analytics/tasks-completed', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res2.ok) setTasksCompleted((await res2.json()).count);
      else setError('Erro ao buscar analytics de tarefas');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>Analytics</Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6">Total de logins</Typography>
        <Typography>{logins !== null ? logins : '...'}</Typography>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">Tarefas concluídas</Typography>
        <Typography>{tasksCompleted !== null ? tasksCompleted : '...'}</Typography>
      </Paper>
    </Box>
  );
}
