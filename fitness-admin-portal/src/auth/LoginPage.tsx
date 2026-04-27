import { Login, LoginForm } from 'react-admin';
import { Box, Typography, Paper } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

const MyLoginPage = () => (
    <Login>
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                mt: 8,
            }}
        >
            <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 400 }}>
                <FitnessCenterIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" component="h1" gutterBottom>
                    Fitness Admin
                </Typography>
                <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                    Sign in to manage your fitness community
                </Typography>
                <LoginForm />
            </Paper>
        </Box>
    </Login>
);

export default MyLoginPage;
