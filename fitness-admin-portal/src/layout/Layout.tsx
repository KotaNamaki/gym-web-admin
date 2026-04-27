import { Layout, AppBar, UserMenu, Logout } from 'react-admin';
import { Box, Typography } from '@mui/material';

const MyAppBar = () => (
    <AppBar userMenu={<UserMenu><Logout /></UserMenu>} container={Box}>
        <Typography
            variant="h6"
            color="inherit"
            id="react-admin-title"
            sx={{
                fontWeight: 800,
                fontSize: '1.25rem',
                letterSpacing: '-0.025em',
            }}
        >
            FITNESS<span style={{ color: '#3b82f6' }}>ADMIN</span>
        </Typography>
        <Box flex="1" />
    </AppBar>
);

export const MyLayout = (props: any) => <Layout {...props} appBar={MyAppBar} />;
