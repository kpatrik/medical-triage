import { useState } from 'react';
import {
  Box, Button, Typography, Card, CardContent,
  Chip, Alert, AppBar, Toolbar, CircularProgress, Divider
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import { AssessmentResponse, Booking, RecommendationType } from '../types';
import { submitBooking } from '../api/client';

const INITIAL_ROWS = 5;
const BOX_HEIGHT = 340;

interface Props {
  assessment: AssessmentResponse;
  onBooked: (booking: Booking) => void;
  onCancel: () => void;
}

const REC_CONFIG: Record<RecommendationType, {
  icon: React.ReactNode; label: string; desc: string; color: string; bgColor: string;
}> = {
  Chat: {
    icon: <ChatOutlinedIcon />,
    label: 'Online Chat Support',
    desc: 'Your symptoms appear mild. A trained health advisor via chat can help guide you, answer questions, and advise next steps — no in-person visit needed.',
    color: '#2e7d6b',
    bgColor: '#e8f5f1',
  },
  Nurse: {
    icon: <MedicalServicesOutlinedIcon />,
    label: 'Nurse Consultation',
    desc: 'Your symptoms indicate a moderate level of concern. A qualified nurse will assess you, provide treatment where possible, and refer to a doctor if needed.',
    color: '#3a6f9a',
    bgColor: '#e8f2f9',
  },
  Doctor: {
    icon: <LocalHospitalIcon />,
    label: 'Doctor Appointment',
    desc: "Your symptoms suggest you need a doctor's attention. A doctor will perform a thorough assessment, diagnose, and prescribe treatment or further tests.",
    color: '#1f5a4c',
    bgColor: '#e0f0eb',
  },
};

// Group slots by date, sorted
interface DayGroup {
  dateKey: string;       // e.g. "2026-04-23"
  weekday: string;       // "Thu"
  day: number;           // 23
  month: string;         // "April"
  year: number;          // 2026
  slots: string[];       // ISO strings
}

function groupSlotsByDate(slots: string[]): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const slot of slots) {
    const d = new Date(slot);
    const dateKey = slot.substring(0, 10);
    if (!map.has(dateKey)) {
      map.set(dateKey, {
        dateKey,
        weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
        day: d.getDate(),
        month: d.toLocaleDateString('en-GB', { month: 'long' }),
        year: d.getFullYear(),
        slots: [],
      });
    }
    map.get(dateKey)!.slots.push(slot);
  }
  return Array.from(map.values());
}

function formatTime(slot: string): string {
  return new Date(slot).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export default function ResultsScreen({ assessment, onBooked, onCancel }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(false);

  const rec = REC_CONFIG[assessment.recommendation];
  const groups = groupSlotsByDate(assessment.availableSlots);
  const visibleGroups = expanded ? groups : groups.slice(0, INITIAL_ROWS);
  const hasMore = groups.length > INITIAL_ROWS;
  const hiddenCount = groups.length - INITIAL_ROWS;

  const handleBook = async () => {
    if (!selected) return;
    setLoading(true);
    setError('');
    try {
      const result = await submitBooking(selected, assessment.recommendation);
      onBooked(result);
    } catch {
      setError('Booking failed. Please try selecting another slot.');
    } finally {
      setLoading(false);
    }
  };

  // Track which month headers have been rendered to avoid duplicates
  let lastMonth = '';

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar>
          <Button startIcon={<ArrowBackIcon />} onClick={onCancel} color="inherit" sx={{ color: 'text.secondary' }}>
            Back to home
          </Button>
          <Box sx={{ flex: 1 }} />
          <Box sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LocalHospitalIcon sx={{ color: 'white', fontSize: 18 }} />
          </Box>
          <Box sx={{ flex: 1 }} />
        </Toolbar>
      </AppBar>

      <Box sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        maxWidth: 720,
        width: '100%',
        mx: 'auto',
        px: { xs: 3, sm: 5 },
        py: { xs: 4, sm: 6 },
        gap: 1,
      }}>
        {/* Recommendation card */}
        <Card elevation={0} sx={{ bgcolor: rec.bgColor, border: 'none' }}>
          <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
              <Box sx={{
                width: 52, height: 52, borderRadius: 2, bgcolor: `${rec.color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: rec.color, flexShrink: 0, '& svg': { fontSize: 26 },
              }}>
                {rec.icon}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="overline" sx={{ color: `${rec.color}99`, fontWeight: 700, display: 'block' }}>
                  Recommended care
                </Typography>
                <Typography variant="h6" sx={{ color: rec.color, lineHeight: 1.7 }}>{rec.label}</Typography>
              </Box>
              <Chip label={assessment.recommendation} sx={{ bgcolor: rec.color, color: 'white', fontWeight: 700 }} />
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{rec.desc}</Typography>
          </CardContent>
        </Card>

        {/* Slot section */}
        <Box flex={2}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>Choose a time slot</Typography>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
            Select from available 15-minute appointments
          </Typography>

          {groups.length === 0 ? (
            <Alert severity="info">No slots available at the moment. Please try again later.</Alert>
          ) : (
            <Box sx={{
              height: BOX_HEIGHT,
              borderRadius: 3,
              bgcolor: 'background.paper',
              boxShadow: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}>
              {/* Scrollable calendar-style list */}
              <Box sx={{
                flex: 1,
                overflowY: 'auto',
                '&::-webkit-scrollbar': { width: 5 },
                '&::-webkit-scrollbar-track': { background: 'transparent' },
                '&::-webkit-scrollbar-thumb': { background: '#b0ccd8', borderRadius: 3 },
              }}>
                {visibleGroups.map((group, idx) => {
                  const showMonthHeader = group.month !== lastMonth;
                  lastMonth = group.month;

                  return (
                    <Box key={group.dateKey}>
                      {/* Month header */}
                      {showMonthHeader && (
                        <Box sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          px: 3,
                          pt: idx === 0 ? 2.5 : 3,
                          pb: 1,
                        }}>
                          <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', color: 'text.primary' }}>
                            {group.month}
                          </Typography>
                          <Typography sx={{ fontWeight: 400, fontSize: '1rem', color: 'text.disabled' }}>
                            {group.year}
                          </Typography>
                        </Box>
                      )}

                      <Divider sx={{ mx: 0 }} />

                      {/* Day row */}
                      <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        px: 3,
                        py: 1.8,
                      }}>
                        {/* Day label */}
                        <Box sx={{ minWidth: 44, flexShrink: 0 }}>
                          <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: 'text.secondary', lineHeight: 1.2 }}>
                            {group.weekday}
                          </Typography>
                          <Typography sx={{ fontSize: '1.3rem', fontWeight: 700, color: 'text.primary', lineHeight: 1.1 }}>
                            {group.day}
                          </Typography>
                        </Box>

                        {/* Time chips */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {group.slots.map((slot) => {
                            const isSelected = selected === slot;
                            return (
                              <Box
                                key={slot}
                                onClick={() => setSelected(slot)}
                                sx={{
                                  px: 2.2,
                                  py: 1.2,
                                  borderRadius: 2.5,
                                  bgcolor: isSelected ? 'primary.main' : 'rgba(46,125,107,0.1)',
                                  color: isSelected ? 'white' : 'primary.dark',
                                  fontWeight: 700,
                                  fontSize: '0.95rem',
                                  cursor: 'pointer',
                                  fontFamily: '"Sora", sans-serif',
                                  transition: 'all 0.15s ease',
                                  userSelect: 'none',
                                  '&:hover': {
                                    bgcolor: isSelected ? 'primary.dark' : 'rgba(46,125,107,0.18)',
                                  },
                                }}
                              >
                                {formatTime(slot)}
                              </Box>
                            );
                          })}
                        </Box>
                      </Box>
                    </Box>
                  );
                })}

                {/* Last divider */}
                <Divider />
              </Box>

              {/* See more pinned at bottom */}
              {hasMore && (
                <Button
                  fullWidth
                  onClick={() => setExpanded(!expanded)}
                  sx={{
                    
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 0,
                    py: 1.3,
                    color: expanded ? 'text.secondary' : 'primary.main',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    bgcolor: 'background.paper',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    '&:hover': { bgcolor: 'rgba(46,125,107,0.04)' },
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  {expanded ? 'Show less' : (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <KeyboardArrowDownIcon sx={{ fontSize: 20, color: 'primary.main' }} />
                      <KeyboardArrowDownIcon sx={{ fontSize: 20, color: 'primary.main', ml: -1.5 }} />
                      &nbsp;{hiddenCount} more {hiddenCount === 1 ? 'day' : 'days'}
                    </Box>
                  )}
                </Button>
              )}
            </Box>
          )}
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        <Button
          variant="contained"
          size="large"
          endIcon={loading ? undefined : <ArrowForwardIcon />}
          onClick={handleBook}
          disabled={!selected || loading}
          sx={{ py: 1.6, fontSize: '1rem', mt: 'auto' }}
        >
          {loading ? <CircularProgress size={22} sx={{ color: 'white' }} /> : 'Confirm appointment'}
        </Button>
      </Box>
    </Box>
  );
}
