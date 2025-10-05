import { createTheme } from '@mui/material/styles';


const theme = createTheme({
palette: {
primary: { main: '#2E5077', contrastText: '#F6F4F0' },
secondary: { main: '#4DA1A9' },
info: { main: '#79D7BE' },
background: { default: '#F6F4F0', paper: '#FFFFFF' },
text: { primary: '#2E5077', secondary: '#4DA1A9' },
},
typography: {
fontFamily: [
'Inter',
'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial',
'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'
].join(','),
h1: { fontWeight: 700 },
h2: { fontWeight: 700 },
h3: { fontWeight: 700 },
},
shape: { borderRadius: 12 },
components: {
MuiButton: {
defaultProps: { size: 'medium', variant: 'contained', color: 'primary' },
},
MuiAppBar: {
styleOverrides: {
colorPrimary: { backgroundColor: '#2E5077' },
},
},
},
});


export default theme;