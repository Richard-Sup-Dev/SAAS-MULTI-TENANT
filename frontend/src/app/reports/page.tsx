"use client";
import { useEffect, useState } from "react";
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Alert, CircularProgress } from '@mui/material';

export default function ReportsPage() {
  useAuthRedirect();
  const [userCount, setUserCount] = useState<number|null>(null);
  const [tasksByStatus, setTasksByStatus] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    fetchReports();
  }, []);

  async function fetchReports() {
    setLoading(true);
    setError('');
    try {
      const res1 = await fetch('http://localhost:4000/differentials/reports/user-count', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res1.ok) setUserCount((await res1.json()).count);
      else setError('Erro ao buscar relatório de usuários');
      const res2 = await fetch('http://localhost:4000/differentials/reports/tasks-by-status', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res2.ok) setTasksByStatus(await res2.json());
      else setError('Erro ao buscar relatório de tarefas');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>Relatórios</Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6">Usuários cadastrados</Typography>
        <Typography>{userCount !== null ? userCount : '...'}</Typography>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">Tarefas por status</Typography>
        {tasksByStatus ? (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Status</TableCell>
                <TableCell>Quantidade</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(tasksByStatus).map(([status, count]) => (
                <TableRow key={status}>
                  <TableCell>{status}</TableCell>
                  <TableCell>{count as any}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : '...'}
      </Paper>
    </Box>
  );
}
