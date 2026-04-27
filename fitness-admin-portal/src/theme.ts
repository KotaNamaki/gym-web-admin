import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#3b82f6',
        },
        secondary: {
            main: '#3b82f6',
        },
        background: {
            default: '#0a0a0a',
            paper: '#141414',
        },
        text: {
            primary: '#e5e5e5',
            secondary: '#a3a3a3',
        },
        divider: '#262626',
        error: {
            main: '#f87171',
        },
        success: {
            main: '#4ade80',
        },
        warning: {
            main: '#facc15',
        },
    },
    typography: {
        fontFamily: "'Inter', -apple-system, sans-serif",
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    border: '1px solid #262626',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#141414',
                    borderBottom: '1px solid #262626',
                    boxShadow: 'none',
                    color: '#e5e5e5',
                },
            },
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#141414',
                    borderRight: '1px solid #262626',
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: '1px solid #262626',
                    padding: '16px',
                },
                head: {
                    color: '#a3a3a3',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    '&.Mui-selected': {
                        backgroundColor: 'rgba(59, 130, 246, 0.08)',
                        color: '#3b82f6',
                        borderLeft: '3px solid #3b82f6',
                        '& .MuiListItemIcon-root': {
                            color: '#3b82f6',
                        },
                    },
                },
            },
        },
    },
});
