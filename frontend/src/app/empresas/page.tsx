"use client";
import { useEffect, useState } from 'react';
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import {
  Box, Typography, Paper, TextField, Button, Select, MenuItem, Table, TableHead, TableRow, TableCell, TableBody, Snackbar, Alert, CircularProgress, useMediaQuery, useTheme, IconButton, Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';

export default function EmpresasPage() {
  useAuthRedirect();
  const [empresas, setEmpresas] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [planId, setPlanId] = useState('');
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [snackOpen, setSnackOpen] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));


  useEffect(() => {
    fetchEmpresas();
    fetchPlans();
  }, []);

  async function fetchEmpresas() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:4000/companies', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setEmpresas(await res.json());
      else setError('Erro ao buscar empresas');
    } finally {
      setLoading(false);
    }
  }

  async function fetchPlans() {
    const res = await fetch('http://localhost:4000/plans', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) setPlans(await res.json());
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const res = await fetch('http://localhost:4000/companies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name, planId })
    });
    if (res.ok) {
      setSuccess('Empresa criada!');
      setName('');
      setPlanId('');
      fetchEmpresas();
    } else {
      setError('Erro ao criar empresa');
      setSnackOpen(true);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Deseja realmente excluir esta empresa?')) return;
    setError('');
    setSuccess('');
    const res = await fetch(`http://localhost:4000/companies/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.status === 204) {
      setSuccess('Empresa excluída!');
      setSnackOpen(true);
      fetchEmpresas();
    } else {
      setError('Erro ao excluir empresa');
      setSnackOpen(true);
    }
  }

  return (
    <Box
      maxWidth={isMobile ? '100%' : 900}
      mx="auto"
      mt={isMobile ? 2 : 6}
      px={isMobile ? 1 : 0}
      width="100%"
      minHeight="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      bgcolor={theme.palette.mode === 'dark' ? 'background.default' : '#f7f9fb'}
    >
      <Paper
        sx={{
          p: isMobile ? 2 : 5,
          mb: 4,
          width: '100%',
          maxWidth: 900,
          borderRadius: 4,
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
          background: theme.palette.mode === 'dark' ? theme.palette.background.paper : 'rgba(255,255,255,0.95)',
        }}
        elevation={0}
      >
        <Box display="flex" alignItems="center" mb={isMobile ? 2 : 3} gap={1}>
          <AddBusinessIcon color="primary" fontSize="large" />
          <Typography variant={isMobile ? "h6" : "h4"} fontWeight={800} letterSpacing={-1} color="primary.main">
            Empresas
          </Typography>
        </Box>
        <Box
          component="form"
          onSubmit={handleCreate}
          display="flex"
          flexDirection={isMobile ? 'column' : 'row'}
          gap={isMobile ? 2 : 3}
          mb={isMobile ? 2 : 4}
          alignItems={isMobile ? 'stretch' : 'flex-end'}
        >
          <TextField
            label="Nome da empresa"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            sx={{ flex: 2, bgcolor: 'background.paper', borderRadius: 2 }}
            size="medium"
            autoComplete="off"
            InputProps={{ style: { fontWeight: 500 } }}
          />
          <Select
            value={planId}
            onChange={e => setPlanId(e.target.value)}
            required
            displayEmpty
            sx={{ flex: 1, minWidth: 140, bgcolor: 'background.paper', borderRadius: 2 }}
            size="medium"
            inputProps={{ 'aria-label': 'Plano' }}
          >
            <MenuItem value="" disabled>
              <em>Plano</em>
            </MenuItem>
            {plans.map(plan => (
              <MenuItem key={plan.id} value={plan.id}>{plan.name}</MenuItem>
            ))}
          </Select>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ minWidth: 120, fontWeight: 700, boxShadow: '0 2px 8px 0 rgba(25, 118, 210, 0.10)' }}
            size="large"
          >
            Criar
          </Button>
        </Box>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight={120}>
            <CircularProgress color="primary" />
          </Box>
        ) : (
          <Box sx={{ overflowX: 'auto', borderRadius: 3, boxShadow: isMobile ? 0 : '0 2px 12px 0 rgba(25, 118, 210, 0.07)' }}>
            <Table size="medium" sx={{ minWidth: 350, background: 'transparent' }}>
              <TableHead>
                <TableRow sx={{ background: theme.palette.mode === 'dark' ? 'rgba(25, 118, 210, 0.10)' : 'rgba(25, 118, 210, 0.04)' }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: isMobile ? 15 : 17 }}>Nome</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: isMobile ? 15 : 17 }}>Plano</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: isMobile ? 15 : 17 }}>Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {empresas.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ py: 5, color: 'text.secondary' }}>
                      Nenhuma empresa cadastrada.
                    </TableCell>
                  </TableRow>
                ) : empresas.map(emp => (
                  <TableRow key={emp.id} hover sx={{ transition: 'background 0.2s', cursor: 'pointer' }}>
                    <TableCell sx={{ fontWeight: 500 }}>{emp.name}</TableCell>
                    <TableCell>{plans.find(p => p.id === emp.planId)?.name || emp.planId}</TableCell>
                    <TableCell align="right">
                      <Tooltip title="Excluir empresa" arrow>
                        <IconButton color="error" size={isMobile ? "small" : "medium"} onClick={() => handleDelete(emp.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        )}
        <Snackbar open={snackOpen} autoHideDuration={3000} onClose={() => setSnackOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
          {success ? (
            <Alert onClose={() => setSnackOpen(false)} severity="success" sx={{ width: '100%' }}>{success}</Alert>
          ) : error ? (
            <Alert onClose={() => setSnackOpen(false)} severity="error" sx={{ width: '100%' }}>{error}</Alert>
          ) : undefined}
        </Snackbar>
      </Paper>
    </Box>
  );
}
