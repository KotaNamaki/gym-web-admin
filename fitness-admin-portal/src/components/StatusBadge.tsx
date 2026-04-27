import { Badge, Chip } from '@mui/material';

export const StatusBadge = ({ record, source }: { record?: any; source: string }) => {
    if (!record) return null;
    const value = record[source];
    
    let color: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning" = 'default';
    
    switch (value?.toLowerCase()) {
        case 'confirmed':
        case 'completed':
        case 'active':
            color = 'success';
            break;
        case 'pending':
        case 'scheduled':
            color = 'warning';
            break;
        case 'cancelled':
        case 'failed':
            color = 'error';
            break;
        default:
            color = 'default';
    }

    return (
        <Chip 
            label={value} 
            color={color} 
            size="small" 
            variant="outlined"
        />
    );
};
