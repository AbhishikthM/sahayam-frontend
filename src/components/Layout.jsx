// --- File: src/components/Layout.jsx ---
import { useMemo, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Tabs, Tab, Box, Container, Typography,
  IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, Divider
} from '@mui/material';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import MenuIcon from '@mui/icons-material/Menu';

const routes = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
  { label: 'Services', path: '/services' },
  { label: 'Resources', path: '/resources' },
  { label: 'Contact', path: '/contact' },
];

export default function Layout() {
  const location = useLocation();
  const current = useMemo(() => {
    const idx = routes.findIndex(r => r.path === location.pathname);
    return idx === -1 ? 0 : idx;
  }, [location.pathname]);

  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setMobileOpen(open);
  };

  const drawerContent = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <VolunteerActivismIcon color="primary" />
        <Typography variant="h6" color="primary">Sahayam</Typography>
      </Box>
      <Divider />
      <List>
        {routes.map((r) => (
          <ListItem key={r.path} disablePadding>
            <ListItemButton component={Link} to={r.path}>
              <ListItemText primary={r.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" color="primary" elevation={1}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <VolunteerActivismIcon />
            <Typography variant="h6">Sahayam</Typography>
          </Box>

          {/* Desktop Tabs */}
          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            <Tabs value={current} textColor="inherit" indicatorColor="secondary">
              {routes.map((r) => (
                <Tab key={r.path} label={r.label} component={Link} to={r.path} />
              ))}
            </Tabs>
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton color="inherit" sx={{ display: { md: 'none' } }} onClick={toggleDrawer(true)}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer(false)}>
        {drawerContent}
      </Drawer>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Outlet />
      </Container>

      <Box component="footer" sx={{ mt: 'auto', py: 4, textAlign: 'center', bgcolor: 'background.default' }}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Sahayam Psychological Counseling & Wellness Centre, Osmania University
        </Typography>
      </Box>
    </Box>
  );
}
