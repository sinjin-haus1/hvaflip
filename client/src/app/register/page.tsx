'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TextField, Button, Typography, Box, Paper, Alert, CircularProgress, MenuItem, Stack } from '@mui/material';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    role: 'TECHNICIAN',
    businessName: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    const success = await register({
      email: formData.email,
      password: formData.password,
      name: formData.name,
      role: formData.role,
      businessName: formData.businessName,
      phone: formData.phone,
    });
    setLoading(false);
    if (success) {
      router.push('/dashboard');
    } else {
      setError('Registration failed. Email may already be in use.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', py: 4 }}>
      <Paper sx={{ p: 4, maxWidth: 500, width: '100%' }}>
        <Typography variant="h4" gutterBottom color="primary">
          Create Account
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Join HVAFlip and start creating AI videos
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              fullWidth
              helperText="Minimum 8 characters"
            />
            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              select
              label="Account Type"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              fullWidth
            >
              <MenuItem value="TECHNICIAN">HVAC Technician</MenuItem>
              <MenuItem value="ADMIN">Business Owner/Admin</MenuItem>
            </TextField>
            <TextField
              label="Business Name (optional)"
              name="businessName"
              value={formData.businessName}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Phone (optional)"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Create Account'}
          </Button>
          <Button
            variant="text"
            fullWidth
            sx={{ mt: 2 }}
            onClick={() => router.push('/login')}
          >
            Already have an account? Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}