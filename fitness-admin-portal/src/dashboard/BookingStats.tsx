import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader } from '@mui/material';

const BookingStats = ({ statusDistribution }: { statusDistribution: any[] }) => {
    const data = statusDistribution.map(item => ({
        name: item.status || item.name || 'Unknown',
        bookings: item.count !== undefined ? Number(item.count) : (item.bookings !== undefined ? Number(item.bookings) : 0)
    }));

    const displayData = data.length > 0 ? data : [
        { name: 'Pending', bookings: 0 },
        { name: 'Confirmed', bookings: 0 },
        { name: 'Cancel', bookings: 0 },
    ];

    return (
        <Card className="shadow-sm border-[#262626] bg-[#141414]">
            <CardHeader
                title="Booking Status Breakdown"
                titleTypographyProps={{ variant: 'subtitle1', fontWeight: 700, className: 'text-white' }}
            />
            <CardContent sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={displayData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#262626" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#a3a3a3" fontSize={12} />
                        <YAxis axisLine={false} tickLine={false} stroke="#a3a3a3" fontSize={12} />
                        <Tooltip
                             contentStyle={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '8px' }}
                             itemStyle={{ color: '#e5e5e5' }}
                        />
                        <Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
};

export default BookingStats;
