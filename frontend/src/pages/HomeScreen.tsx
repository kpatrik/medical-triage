import {
  Box, Button, Typography, Chip, Card, CardContent,
  AppBar, Toolbar, Avatar, Divider
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { Booking } from '../types';
import { useWaitTime } from '../hooks/useWaitTime';

interface Props {
  user: string;
  booking: Booking | null;
  onStartBooking: () => void;
}

function formatSlot(slot: string) {
  const d = new Date(slot);
  return d.toLocaleString('en-GB', { weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getTimeUntil(slot: string) {
  const diff = new Date(slot).getTime() - Date.now();
  if (diff <= 0) return 'now';
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `in ${mins} mins`;
  const hrs = Math.floor(mins / 60);
  return `in ${hrs}h ${mins % 60}m`;
}

const FEATURES = [
  { icon: <BoltOutlinedIcon />, title: 'Instant triage', desc: 'AI-guided 5-question assessment in under 2 minutes.' },
  { icon: <MedicalServicesOutlinedIcon />, title: 'Right care level', desc: 'Matched to Chat support, a Nurse, or a Doctor based on your answers.' },
  { icon: <CalendarTodayOutlinedIcon />, title: 'Real-time slots', desc: 'Book available 15-minute appointments across 4 clinicians.' },
];

export default function HomeScreen({ user, booking, onStartBooking }: Props) {
  const waitTime = useWaitTime();
  const firstName = user.split(' ')[0];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LocalHospitalIcon sx={{ color: 'white', fontSize: 18 }} />
            </Box>
            <Typography sx={{ fontFamily: '"Lora", serif', fontWeight: 600, fontSize: '1.1rem', color: 'text.primary' }}>
              MediTriage
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>{firstName}</Typography>
            <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: '0.85rem', fontWeight: 700 }}>
              {firstName[0].toUpperCase()}
            </Avatar>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ maxWidth: 800, mx: 'auto', px: { xs: 3, sm: 5 }, py: { xs: 5, sm: 8 } }}>
        {/* Hero */}
        <Box sx={{ mb: 6 }}>
          <Chip
            icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: 'success.main !important' }} />}
            label={<>See a doctor in <strong>&nbsp;{waitTime}</strong></>}
            sx={{ mb: 3, bgcolor: 'success.light', color: 'success.main', fontWeight: 500, fontSize: '0.875rem', height: 32, '& .MuiChip-icon': { ml: 1 } }}
          />

          <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', sm: '3rem' }, mb: 2, lineHeight: 1.15 }}>
            Fast access to{' '}
            <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>
              the care you need.
            </Box>
          </Typography>

          <Typography color="text.secondary" sx={{ fontSize: '1.05rem', maxWidth: 520, lineHeight: 1.7, mb: 4 }}>
            Answer 5 short questions to find out what level of care is right for you, then book a slot instantly.
          </Typography>

          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={onStartBooking}
            sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
          >
            Book Meeting
          </Button>
        </Box>

        {/* Upcoming booking */}
        {booking && (
          <Card sx={{ mb: 5, bgcolor: '#1c2f38', border: 'none' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CalendarTodayOutlinedIcon sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 20 }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                    Upcoming appointment
                  </Typography>
                  <Typography sx={{ color: 'white', fontWeight: 600 }}>{getTimeUntil(booking.slot)}</Typography>
                </Box>
                <Chip label={booking.recommendation} size="small" sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 700 }} />
              </Box>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>{formatSlot(booking.slot)}</Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', fontFamily: 'monospace' }}>#{booking.confirmationId}</Typography>
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Feature cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {FEATURES.map((f) => (
            <Card key={f.title} variant="outlined" sx={{ border: '1px solid', borderColor: 'divider', '&:hover': { borderColor: 'primary.light' }, transition: 'border-color 0.2s' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, py: '18px !important' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'rgba(46,125,107,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'primary.main' }}>
                  {f.icon}
                </Box>
                <Box>
                  <Typography fontWeight={600} sx={{ mb: 0.3 }}>{f.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{f.desc}</Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
