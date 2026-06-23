import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';
import { CheckCircle, RadioButtonUnchecked } from '@mui/icons-material';
import { passwordRules, passwordStrength } from '../../utils/validation';

interface PasswordRequirementsProps {
  value: string;
  /** Hide until the user starts typing. */
  showWhenEmpty?: boolean;
}

const STRENGTH_LABELS = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['#DC2626', '#F59E0B', '#F59E0B', '#16A34A', '#16A34A'];

/** Live password-policy checklist + strength meter. */
const PasswordRequirements: React.FC<PasswordRequirementsProps> = ({ value, showWhenEmpty = false }) => {
  if (!value && !showWhenEmpty) return null;

  const satisfied = passwordStrength(value);
  const pct = (satisfied / passwordRules.length) * 100;
  const idx = Math.max(0, satisfied - 1);

  return (
    <Box sx={{ mt: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <LinearProgress
          variant="determinate"
          value={pct}
          sx={{
            flexGrow: 1,
            height: 6,
            borderRadius: 3,
            bgcolor: 'action.hover',
            '& .MuiLinearProgress-bar': { bgcolor: value ? STRENGTH_COLORS[idx] : 'transparent' },
          }}
        />
        {value && (
          <Typography variant="caption" sx={{ color: STRENGTH_COLORS[idx], fontWeight: 600, minWidth: 64 }}>
            {STRENGTH_LABELS[idx]}
          </Typography>
        )}
      </Box>
      <Box sx={{ display: 'grid', gap: 0.5 }}>
        {passwordRules.map((rule) => {
          const ok = rule.test(value);
          return (
            <Box key={rule.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              {ok ? (
                <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
              ) : (
                <RadioButtonUnchecked sx={{ fontSize: 16, color: 'text.disabled' }} />
              )}
              <Typography variant="caption" sx={{ color: ok ? 'success.main' : 'text.secondary' }}>
                {rule.label}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default PasswordRequirements;
