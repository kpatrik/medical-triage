import { useState } from 'react';
import {
  Box, Button, Typography, LinearProgress,
  Alert, Paper, AppBar, Toolbar
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { QUESTIONS } from '../api/questions';
import { AssessmentResponse } from '../types';
import { submitAssessment } from '../api/client';

interface Props {
  onComplete: (result: AssessmentResponse) => void;
  onCancel: () => void;
}

export default function QuestionnaireScreen({ onComplete, onCancel }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const question = QUESTIONS[currentIndex];
  const answer = answers[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;
  const isLast = currentIndex === QUESTIONS.length - 1;

  const selectAnswer = (score: number) => {
    const updated = [...answers];
    updated[currentIndex] = score;
    setAnswers(updated);
  };

  const handleNext = async () => {
    if (answer === null) return;
    if (!isLast) { setCurrentIndex(currentIndex + 1); return; }
    const total = answers.reduce<number>((sum, s) => sum + (s ?? 0), 0);
    setLoading(true);
    setError('');
    try {
      const result = await submitAssessment(total);
      onComplete(result);
    } catch {
      setError('Could not reach the server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.paper', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Button startIcon={<CloseIcon />} onClick={onCancel} color="inherit" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Cancel
          </Button>
          <Box sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LocalHospitalIcon sx={{ color: 'white', fontSize: 18 }} />
          </Box>
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {currentIndex + 1} / {QUESTIONS.length}
          </Typography>
        </Toolbar>
        <LinearProgress variant="determinate" value={progress} color="primary" sx={{ height: 3 }} />
      </AppBar>

      <Box sx={{ flex: 1, maxWidth: 640, width: '100%', mx: 'auto', px: { xs: 3, sm: 5 }, py: { xs: 5, sm: 7 }, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Box>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 700, mb: 1.5, display: 'block' }}>
            Question {currentIndex + 1} of {QUESTIONS.length}
          </Typography>
          <Typography variant="h4" sx={{ fontSize: { xs: '1.4rem', sm: '1.75rem' }, lineHeight: 1.3 }}>
            {question.text}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }} role="radiogroup" aria-label={question.text}>
          {question.options.map((opt) => {
            const selected = answer === opt.score;
            return (
              <Paper
                key={opt.score}
                role="radio"
                aria-checked={selected}
                onClick={() => selectAnswer(opt.score)}
                elevation={0}
                sx={{
                  p: 2.2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  cursor: 'pointer',
                  border: '1.5px solid',
                  borderColor: selected ? 'primary.main' : 'divider',
                  bgcolor: selected ? 'rgba(46,125,107,0.05)' : 'background.default',
                  borderRadius: 3,
                  transition: 'all 0.15s ease',
                  boxShadow: selected ? '0 0 0 3px rgba(46,125,107,0.12)' : 'none',
                  '&:hover': { borderColor: 'primary.light', bgcolor: 'rgba(46,125,107,0.03)' },
                }}
              >
                {selected
                  ? <CheckCircleIcon sx={{ color: 'primary.main', fontSize: 22, flexShrink: 0 }} />
                  : <RadioButtonUncheckedIcon sx={{ color: 'divider', fontSize: 22, flexShrink: 0 }} />}
                <Typography fontWeight={selected ? 600 : 400} sx={{ color: selected ? 'primary.dark' : 'text.primary' }}>
                  {opt.label}
                </Typography>
              </Paper>
            );
          })}
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => setCurrentIndex(currentIndex - 1)}
            disabled={currentIndex === 0}
            sx={{ color: 'text.secondary', borderColor: 'divider' }}
          >
            Back
          </Button>
          <Button
            variant="contained"
            endIcon={!loading && !isLast ? <ArrowForwardIcon /> : undefined}
            onClick={handleNext}
            disabled={answer === null || loading}
            fullWidth
            sx={{ py: 1.3 }}
          >
            {loading ? 'Submitting…' : isLast ? 'See results' : 'Next'}
          </Button>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }} aria-hidden="true">
          {QUESTIONS.map((_, i) => (
            <Box
              key={i}
              onClick={() => { if (i < currentIndex || answers[i] !== null) setCurrentIndex(i); }}
              sx={{
                width: i === currentIndex ? 20 : 8, height: 8, borderRadius: 4,
                bgcolor: i === currentIndex ? 'primary.main' : answers[i] !== null ? 'rgba(46,125,107,0.3)' : 'divider',
                cursor: i < currentIndex || answers[i] !== null ? 'pointer' : 'default',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
