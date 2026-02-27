import {
  Box, Button, Typography, Card, CardContent,
  Chip, Divider, List, ListItem, ListItemIcon, ListItemText
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Booking } from '../types';

interface Props {
  booking: Booking;
  onReturnHome: () => void;
}

function formatSlot(slot: string) {
  return new Date(slot).toLocaleString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

const TIPS = [
  'Have your ID and insurance card ready',
  'Arrive or connect 5 minutes early',
  'Note any medications you are currently taking',
];

export default function ConfirmedScreen({ booking, onReturnHome }: Props) {
  return (
    <Box sx={{
      minHeight: '100vh',
      bgcolor: 'background.default',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      px: 3,
      py: 6,
    }}>
      <Box sx={{ maxWidth: 500, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, textAlign: 'center' }}>
        <Box sx={{
          '@keyframes pop': {
            from: { opacity: 0, transform: 'scale(0.4)' },
            to: { opacity: 1, transform: 'scale(1)' },
          },
          animation: 'pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        }}>
          <CheckCircleIcon sx={{ fontSize: 88, color: 'primary.main' }} />
        </Box>

        <Box>
          <Typography variant="h3" sx={{ mb: 1, fontSize: { xs: '1.8rem', sm: '2.2rem' } }}>
            Booking confirmed!
          </Typography>
          <Typography color="text.secondary">
            Your appointment has been booked. See you soon.
          </Typography>
        </Box>

        <Card sx={{ width: '100%', textAlign: 'left' }}>
          <CardContent sx={{ p: 0 }}>
            {[
              { label: 'Date & Time', value: formatSlot(booking.slot) },
              {
                label: 'Care type',
                value: <Chip label={booking.recommendation} size="small" sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 700 }} />
              },
              {
                label: 'Confirmation ID',
                value: (
                  <Typography component="span" sx={{ fontFamily: 'monospace', fontSize: '0.85rem', bgcolor: 'background.default', px: 1.5, py: 0.5, borderRadius: 1 }}>
                    {booking.confirmationId}
                  </Typography>
                )
              },
            ].map((row, i, arr) => (
              <Box key={row.label}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, px: 3, py: 2 }}>
                  <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, color: 'text.disabled' }}>
                    {row.label}
                  </Typography>
                  {typeof row.value === 'string'
                    ? <Typography fontWeight={500} sx={{ textAlign: 'right', fontSize: '0.9rem' }}>{row.value}</Typography>
                    : row.value}
                </Box>
                {i < arr.length - 1 && <Divider />}
              </Box>
            ))}
          </CardContent>
        </Card>

        <Card sx={{ width: '100%', bgcolor: 'background.default', textAlign: 'left' }} variant="outlined">
          <CardContent sx={{ pb: '16px !important' }}>
            <Typography variant="overline" fontWeight={700} color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Before your appointment
            </Typography>
            <List dense disablePadding>
              {TIPS.map((tip) => (
                <ListItem key={tip} disableGutters disablePadding sx={{ py: 0.3 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <ArrowForwardIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                  </ListItemIcon>
                  <ListItemText primary={tip} primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>

        <Button
          variant="contained"
          color="secondary"
          size="large"
          onClick={onReturnHome}
          sx={{ px: 5, py: 1.5 }}
        >
          Return to home
        </Button>
      </Box>
    </Box>
  );
}
