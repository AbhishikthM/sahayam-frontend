import { useMemo, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Box, Container, Typography,
  IconButton, Drawer, List, ListItem, ListItemButton,
  ListItemText, Divider, Stack, Button,
} from '@mui/material';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import MenuIcon from '@mui/icons-material/Menu';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const routes = [
  { label: 'Home',      path: '/' },
  { label: 'About',     path: '/about' },
  { label: 'Team',      path: '/team' },
  { label: 'Services',  path: '/services' },
  { label: 'Resources', path: '/resources' },
  { label: 'Contact',   path: '/contact' },
];

export default function Layout() {
  const location = useLocation();
  const current = useMemo(
    () => routes.findIndex(r => r.path === location.pathname),
    [location.pathname],
  );

  const [mobileOpen, setMobileOpen] = useState(false);
  const toggle = (open) => () => setMobileOpen(open);

  const drawerContent = (
    <Box sx={{ width: 270 }} role="presentation" onClick={toggle(false)}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <VolunteerActivismIcon sx={{ color: 'primary.main', fontSize: 28 }} />
        <Box>
          <Typography variant="h6" fontWeight={700} color="primary.main" lineHeight={1.1}>
            Sahayam
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Wellness Centre
          </Typography>
        </Box>
      </Box>
      <Divider />
      <List sx={{ pt: 1 }}>
        {routes.map((r) => (
          <ListItem key={r.path} disablePadding>
            <ListItemButton
              component={Link}
              to={r.path}
              selected={location.pathname === r.path}
              sx={{
                mx: 1, borderRadius: 2, mb: 0.5,
                '&.Mui-selected': { bgcolor: 'primary.main', color: '#fff', '&:hover': { bgcolor: 'primary.dark' } },
              }}
            >
              <ListItemText primary={r.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Logo */}
          <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }}>
            <Box sx={{
              bgcolor: 'primary.main', borderRadius: '50%', width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <VolunteerActivismIcon sx={{ color: '#fff', fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700} color="primary.main" lineHeight={1.1}>
                Sahayam
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                Compassionate Support · Osmania University
              </Typography>
            </Box>
          </Box>

          {/* Desktop nav links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {routes.map((r, i) => (
              <Button
                key={r.path}
                component={Link}
                to={r.path}
                variant={i === current ? 'contained' : 'text'}
                color="primary"
                size="small"
                sx={{
                  fontWeight: i === current ? 600 : 500,
                  color: i === current ? '#fff' : 'text.primary',
                  px: 2,
                }}
              >
                {r.label}
              </Button>
            ))}
          </Box>

          {/* Mobile hamburger */}
          <IconButton sx={{ display: { md: 'none' }, color: 'text.primary' }} onClick={toggle(true)}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={toggle(false)}>
        {drawerContent}
      </Drawer>

      {/* Page content */}
      <Box component="main" sx={{ flex: 1 }}>
        <Container maxWidth="lg" sx={{ py: 5 }}>
          <Outlet />
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{ bgcolor: 'primary.main', color: '#fff', pt: 6, pb: 3, mt: 'auto' }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 4, md: 2 }}
            justifyContent="space-between"
          >
            {/* Brand */}
            <Box sx={{ maxWidth: 280 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <VolunteerActivismIcon sx={{ fontSize: 24 }} />
                <Typography variant="h6" fontWeight={700}>Sahayam</Typography>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.85, lineHeight: 1.7 }}>
                Psychological Counseling & Wellness Centre, Osmania University.
                Free, confidential support since 2010.
              </Typography>
            </Box>

            {/* Quick Links */}
            <Box>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>
                Quick Links
              </Typography>
              <Stack spacing={0.75}>
                {routes.map(r => (
                  <Typography
                    key={r.path}
                    component={Link}
                    to={r.path}
                    variant="body2"
                    sx={{ color: 'inherit', textDecoration: 'none', opacity: 0.85, '&:hover': { opacity: 1 } }}
                  >
                    {r.label}
                  </Typography>
                ))}
              </Stack>
            </Box>

            {/* Contact */}
            <Box>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>
                Contact
              </Typography>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <LocationOnIcon sx={{ fontSize: 18, mt: 0.3, opacity: 0.8 }} />
                  <Typography variant="body2" sx={{ opacity: 0.85, lineHeight: 1.6 }}>
                    University College of Science,<br />Osmania University, Hyderabad – 500007
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CallIcon sx={{ fontSize: 18, opacity: 0.8 }} />
                  <Typography
                    component="a"
                    href="tel:+914027682451"
                    variant="body2"
                    sx={{ color: 'inherit', textDecoration: 'none', opacity: 0.85, '&:hover': { opacity: 1 } }}
                  >
                    040-27682451
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <EmailIcon sx={{ fontSize: 18, opacity: 0.8 }} />
                  <Typography
                    component="a"
                    href="mailto:sahayamou@gmail.com"
                    variant="body2"
                    sx={{ color: 'inherit', textDecoration: 'none', opacity: 0.85, '&:hover': { opacity: 1 } }}
                  >
                    sahayamou@gmail.com
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            {/* Crisis */}
            <Box>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>
                Crisis Line
              </Typography>
              <Box sx={{ bgcolor: 'rgba(255,255,255,0.12)', borderRadius: 2, p: 2 }}>
                <Typography variant="body2" sx={{ opacity: 0.85, mb: 0.5 }}>
                  Mon – Sat · 10:00 – 16:00
                </Typography>
                <Typography
                  component="a"
                  href="tel:+918978191578"
                  variant="h6"
                  fontWeight={700}
                  sx={{ color: 'inherit', textDecoration: 'none', display: 'block' }}
                >
                  +91 89781 91578
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  Outside hours: go to nearest hospital
                </Typography>
              </Box>
            </Box>
          </Stack>

          <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.2)' }} />
          <Typography variant="caption" sx={{ opacity: 0.65 }}>
            © {new Date().getFullYear()} Sahayam Psychological Counseling & Wellness Centre, Osmania University
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
