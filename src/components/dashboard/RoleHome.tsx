import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Button,
  Chip,
  CircularProgress,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  FactCheckOutlined,
  InsightsOutlined,
  ReceiptLongOutlined,
  CalendarMonthOutlined,
  NotificationsActiveOutlined,
  PeopleAltOutlined,
  HowToRegOutlined,
  SettingsOutlined,
  AdminPanelSettingsOutlined,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { BRAND } from '../../config/brandColors';
import { formatINR } from '../../utils/format';
import { attendanceService, developmentService, feeService, POSTURE_LABEL } from '../../services';

/**
 * RoleHome — the honest, workflow-driven landing for every role except the
 * Principal (who keeps the Attention Center). A Role Home never invents a KPI
 * or a chart: it greets the user, surfaces today's real work from the workflow
 * engine, and links straight into the screens where that work happens.
 *
 * Vidya Hive is an operating system, not a reporting dashboard — so this screen
 * shows what to *do*, not decorative numbers.
 */

type Tone = 'default' | 'warn' | 'good' | 'info';

interface Signal {
  label: string;
  value: string | number;
  tone?: Tone;
}

interface WorkItem {
  primary: string;
  secondary?: string;
  to: string;
  chip?: string;
}

interface QuickAction {
  label: string;
  to: string;
  icon: React.ReactNode;
  primary?: boolean;
}

interface HomeModel {
  intro: string;
  signals: Signal[];
  work: { title: string; items: WorkItem[]; empty: string } | null;
  actions: QuickAction[];
}

const TONE_COLOR: Record<Tone, string> = {
  default: BRAND.slate,
  warn: BRAND.amber,
  good: BRAND.green,
  info: BRAND.blue,
};

const greetingFor = (name: string) => {
  const hour = new Date().getHours();
  const partOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  return `Good ${partOfDay}, ${name}`;
};

// ----- Per-role model builders (real data only) -----

async function buildTeacher(): Promise<HomeModel> {
  const [todayRes, workRes] = await Promise.all([
    attendanceService.today(),
    developmentService.worklist(),
  ]);
  const sessions = todayRes.data.sessions ?? [];
  const pending = sessions.filter((s) => s.state !== 'SUBMITTED');
  const needs = workRes.data.needsSupport ?? [];
  const cases = workRes.data.cases ?? [];

  return {
    intro: 'Your day at a glance — take the register, then support the students who need it.',
    signals: [
      { label: 'Registers due today', value: sessions.length, tone: 'info' },
      { label: 'Not yet submitted', value: pending.length, tone: pending.length ? 'warn' : 'good' },
      { label: 'Students flagged for support', value: needs.length, tone: needs.length ? 'warn' : 'default' },
      { label: 'Active growth cases', value: cases.length, tone: 'default' },
    ],
    work: {
      title: "Today's registers",
      items: pending.map((s) => ({
        primary: `Grade ${s.grade} · Section ${s.section}`,
        secondary: s.state === 'OPEN' ? 'Marking in progress' : 'Not started yet',
        to: '/attendance',
        chip: s.state === 'OPEN' ? 'Open' : 'To do',
      })),
      empty: 'Every register for today is submitted. Nothing pending.',
    },
    actions: [
      { label: "Take today's register", to: '/attendance', icon: <FactCheckOutlined />, primary: true },
      { label: 'Review student growth', to: '/development', icon: <InsightsOutlined /> },
    ],
  };
}

async function buildAccountant(): Promise<HomeModel> {
  const res = await feeService.worklist();
  const rels = res.data.relationships ?? [];
  const awaiting = rels.filter((r) => r.state === 'AWAITING');
  const followUp = rels.filter((r) => r.state === 'REMINDER' || r.state === 'FOLLOW_UP');
  const escalated = rels.filter((r) => r.state === 'ESCALATED');
  const nudge = [...awaiting, ...followUp].slice(0, 6);

  return {
    intro: 'Fees are a relationship, not a ledger. Here are the families to reach out to today.',
    signals: [
      { label: 'Families in your care', value: rels.length, tone: 'info' },
      { label: 'Awaiting first reminder', value: awaiting.length, tone: awaiting.length ? 'warn' : 'good' },
      { label: 'Following up', value: followUp.length, tone: 'default' },
      { label: 'With the Principal', value: escalated.length, tone: escalated.length ? 'warn' : 'default' },
    ],
    work: {
      title: 'Relationships that need a nudge',
      items: nudge.map((r) => ({
        primary: `${r.studentName} · ${r.guardianName}`,
        secondary: `${formatINR(r.outstanding)} outstanding`,
        to: '/fees',
        chip: POSTURE_LABEL[r.state],
      })),
      empty: 'Every family is on track. Nothing needs a nudge right now.',
    },
    actions: [
      { label: 'Open fee relationships', to: '/fees', icon: <ReceiptLongOutlined />, primary: true },
    ],
  };
}

async function buildParent(): Promise<HomeModel> {
  const res = await feeService.guardianView();
  const rels = res.data.relationships ?? [];
  const outstanding = rels.reduce((sum, r) => sum + r.outstanding, 0);

  return {
    intro: 'Everything about your child, in one place.',
    signals: [
      { label: 'Total outstanding', value: formatINR(outstanding), tone: outstanding > 0 ? 'warn' : 'good' },
    ],
    work: {
      title: 'Your children',
      items: rels.map((r) => ({
        primary: `${r.studentName} · Grade ${r.grade}`,
        secondary: r.outstanding > 0 ? `${formatINR(r.outstanding)} due` : 'Fees settled',
        to: '/payments',
        chip: POSTURE_LABEL[r.state],
      })),
      empty: 'Nothing pending right now.',
    },
    actions: [
      { label: 'View & pay fees', to: '/payments', icon: <ReceiptLongOutlined />, primary: true },
      { label: 'View attendance', to: '/attendance', icon: <CalendarMonthOutlined /> },
    ],
  };
}

function buildStudent(): HomeModel {
  return {
    intro: 'Welcome back. Your attendance record is always up to date here.',
    signals: [],
    work: null,
    actions: [
      { label: 'My attendance', to: '/attendance', icon: <CalendarMonthOutlined />, primary: true },
    ],
  };
}

function buildLibrarian(): HomeModel {
  return {
    intro: 'No workflow is assigned to the library yet — here are your quick links.',
    signals: [],
    work: null,
    actions: [
      { label: 'Student directory', to: '/students', icon: <PeopleAltOutlined />, primary: true },
      { label: 'Notifications', to: '/notifications', icon: <NotificationsActiveOutlined /> },
    ],
  };
}

function buildAdmin(): HomeModel {
  return {
    intro: 'Platform administration — configure the school, its people, and its workflows.',
    signals: [],
    work: null,
    actions: [
      { label: 'Admissions', to: '/admission', icon: <HowToRegOutlined />, primary: true },
      { label: 'User management', to: '/users', icon: <AdminPanelSettingsOutlined /> },
      { label: 'Permissions', to: '/permissions', icon: <PeopleAltOutlined /> },
      { label: 'Fee relationships', to: '/fees', icon: <ReceiptLongOutlined /> },
      { label: 'Notifications', to: '/notifications', icon: <NotificationsActiveOutlined /> },
      { label: 'Settings', to: '/settings', icon: <SettingsOutlined /> },
    ],
  };
}

const RoleHome: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [model, setModel] = useState<HomeModel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const role = user?.role;

    const resolve = async (): Promise<HomeModel> => {
      switch (role) {
        case UserRole.TEACHER:
          return buildTeacher();
        case UserRole.ACCOUNTANT:
          return buildAccountant();
        case UserRole.PARENT:
          return buildParent();
        case UserRole.STUDENT:
          return buildStudent();
        case UserRole.LIBRARIAN:
          return buildLibrarian();
        case UserRole.ADMIN:
          return buildAdmin();
        default:
          return buildStudent();
      }
    };

    setLoading(true);
    resolve()
      .then((m) => {
        if (alive) setModel(m);
      })
      .catch(() => {
        // A live-data role whose backend is unreachable still gets an honest,
        // navigable home — never a fabricated one.
        if (alive) {
          setModel({
            intro: 'Here are your workflows.',
            signals: [],
            work: null,
            actions:
              role === UserRole.ACCOUNTANT
                ? [{ label: 'Open fee relationships', to: '/fees', icon: <ReceiptLongOutlined />, primary: true }]
                : role === UserRole.PARENT
                  ? [{ label: 'View & pay fees', to: '/payments', icon: <ReceiptLongOutlined />, primary: true }]
                  : [{ label: "Take today's register", to: '/attendance', icon: <FactCheckOutlined />, primary: true }],
          });
        }
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [user?.role]);

  const firstName = user?.firstName || 'there';

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Decision-first header — lead with the person and their day. */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {greetingFor(firstName)}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {model?.intro ?? 'Loading your workspace…'}
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : model ? (
        <Stack spacing={3}>
          {/* Live signals — real counts from the workflow engine, or nothing. */}
          {model.signals.length > 0 && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  lg: `repeat(${Math.min(4, model.signals.length)}, 1fr)`,
                },
                gap: 2.5,
              }}
            >
              {model.signals.map((s) => {
                const color = TONE_COLOR[s.tone ?? 'default'];
                return (
                  <Card key={s.label} sx={{ height: '100%' }}>
                    <CardContent>
                      <Typography variant="h4" component="div" sx={{ mb: 0.5, color }}>
                        {s.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {s.label}
                      </Typography>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
          )}

          {/* Today's work — the actual items, each a shortcut into the workflow. */}
          {model.work && (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {model.work.title}
                </Typography>
                {model.work.items.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ py: 1.5 }}>
                    {model.work.empty}
                  </Typography>
                ) : (
                  <Stack divider={<Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }} />}>
                    {model.work.items.map((item, i) => (
                      <Box
                        key={`${item.primary}-${i}`}
                        onClick={() => navigate(item.to)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          py: 1.25,
                          cursor: 'pointer',
                          '&:hover': { bgcolor: alpha(BRAND.blue, 0.04) },
                          borderRadius: 1,
                          px: 1,
                          mx: -1,
                        }}
                      >
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Typography variant="body2" fontWeight={600} noWrap>
                            {item.primary}
                          </Typography>
                          {item.secondary && (
                            <Typography variant="caption" color="text.secondary">
                              {item.secondary}
                            </Typography>
                          )}
                        </Box>
                        {item.chip && <Chip label={item.chip} size="small" variant="outlined" />}
                        <ArrowForward fontSize="small" sx={{ color: 'text.disabled' }} />
                      </Box>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          )}

          {/* Quick actions — straight into the workflows this role owns. */}
          <Box>
            <Typography variant="overline" color="text.secondary">
              Quick actions
            </Typography>
            <Stack direction="row" spacing={1.5} sx={{ mt: 1, flexWrap: 'wrap', gap: 1.5 }}>
              {model.actions.map((a) => (
                <Button
                  key={a.label}
                  variant={a.primary ? 'contained' : 'outlined'}
                  startIcon={a.icon}
                  onClick={() => navigate(a.to)}
                >
                  {a.label}
                </Button>
              ))}
            </Stack>
          </Box>
        </Stack>
      ) : null}
    </Box>
  );
};

export default RoleHome;
