"use client";
import { useEffect, useState } from "react";
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Alert, CircularProgress } from '@mui/material';

export default function AuditPage() {
  useAuthRedirect();
  const [logs, setLogs] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    fetchAudit();
  }, []);

  async function fetchAudit() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:4000/differentials/audit', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setLogs(await res.json());
      else setError('Erro ao buscar auditoria');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>Auditoria</Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      <Paper sx={{ p: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Ação</TableCell>
              <TableCell>Usuário</TableCell>
              <TableCell>Data</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs.map((l) => (
              <TableRow key={l.id}>
                <TableCell>{l.action}</TableCell>
                <TableCell>{l.userId || '-'}</TableCell>
                <TableCell>{new Date(l.createdAt).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
