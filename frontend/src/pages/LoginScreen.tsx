import { useState, FormEvent } from 'react';
import {
  Box, Button, TextField, Typography, Alert,
  InputAdornment, IconButton, Paper
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

interface Props {
  onLogin: (name: string) => void;
}

export default function LoginScreen({ onLogin }: Props) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please enter your full name.'); return; }
    if (password.length < 4) { setError('Password must be at least 4 characters.'); return; }
    setError('');
    onLogin(name.trim());
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Left form panel */}
      <Box sx={{
        width: { xs: '100%', md: '460px' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        px: { xs: 4, sm: 6 },
        py: 6,
        bgcolor: 'background.paper',
        borderRight: { md: '1px solid' },
        borderColor: { md: 'divider' },
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 5 }}>
          <Box sx={{
            width: 40, height: 40, borderRadius: 2,
            bgcolor: 'primary.main', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <LocalHospitalIcon sx={{ color: 'white', fontSize: 22 }} />
          </Box>
          <Typography variant="h6" sx={{ fontFamily: '"Lora", serif', fontWeight: 600, letterSpacing: '-0.01em', color: 'text.primary' }}>
            MediTriage
          </Typography>
        </Box>

        <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', sm: '2.2rem' }, mb: 1 }}>
          Welcome back
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Sign in to access fast, guided healthcare.
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="Full name"
            placeholder="e.g. Anna Svensson"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword
                      ? <VisibilityOffOutlinedIcon sx={{ fontSize: 18 }} />
                      : <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {error && <Alert severity="error" sx={{ py: 0.5 }}>{error}</Alert>}

          <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1, py: 1.5 }}>
            Sign in
          </Button>
        </Box>

        <Typography variant="caption" color="text.disabled" sx={{ mt: 4, textAlign: 'center', display: 'block' }}>
          Mock login — any name + 4+ character password works
        </Typography>
      </Box>

      {/* Right visual panel */}
      <Box sx={{
        flex: 1,
        display: { xs: 'none', md: 'flex' },
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#1c2f38',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Box sx={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', bgcolor: 'rgba(46,125,107,0.25)', top: -100, right: -100, filter: 'blur(90px)' }} />
        <Box sx={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', bgcolor: 'rgba(74,127,165,0.2)', bottom: -80, left: -80, filter: 'blur(70px)' }} />
        <Box sx={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', bgcolor: 'rgba(58,140,110,0.15)', top: '40%', left: '30%', filter: 'blur(60px)' }} />

        <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', px: 5 }}>
          <Typography sx={{ fontFamily: '"Lora", serif', fontSize: '3rem', color: 'white', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 600 }}>
            Healthcare,
          </Typography>
          <Typography sx={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '3rem', color: 'rgba(46,200,160,0.8)', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 400 }}>
            on your terms.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 5 }}>
            {['5 questions', '15 min slots', '4 clinicians'].map((t) => (
              <Paper key={t} sx={{ bgcolor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 2, px: 2, py: 1 }}>
                <Typography sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.8rem', fontWeight: 500 }}>
                  {t}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
