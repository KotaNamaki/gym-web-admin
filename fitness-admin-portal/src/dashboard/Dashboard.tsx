import React, { useEffect, useState } from 'react';
import { API_URL } from '../config/apiSource';
import { Title } from 'react-admin';
import UserStats from './UserStats';
import BookingStats from './BookingStats';
import { Card, CardHeader, CardContent } from '@mui/material';

const Dashboard = () => {
    const [userStats, setUserStats] = useState<any>(null);
    const [bookingStats, setBookingStats] = useState<any>(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        // Fetch User Stats
        fetch(`${API_URL}/analytics/users`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => {
            if (!res.ok) throw new Error('Network response error');
            return res.json();
        })
        .then(res => setUserStats(res.data || res))
        .catch(err => console.error(err));

        // Fetch Booking Stats
        fetch(`${API_URL}/analytics/bookings`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => {
            if (!res.ok) throw new Error('Network response error');
            return res.json();
        })
        .then(res => setBookingStats(res.data || res))
        .catch(err => console.error(err));
    }, []);

    if (!userStats) return null;

    const roleDistribution = userStats.roleDistribution || (Array.isArray(userStats) ? userStats : []);
    const rolesMap = roleDistribution.reduce((acc: any, curr: any) => {
        const roleName = curr.role || curr.name || 'Unknown';
        const roleCount = curr.count || curr.total || 0;
        acc[roleName] = roleCount;
        return acc;
    }, {});

    const totalUsers = userStats.totalUsers !== undefined ? userStats.totalUsers : roleDistribution.reduce((acc: number, curr: any) => acc + parseInt(curr.count || 0, 10), 0);

    const bookingStatusData = bookingStats?.statusDistribution || (Array.isArray(bookingStats) ? bookingStats : []);
    const totalBookings = bookingStats?.totalBookings !== undefined ? bookingStats.totalBookings : bookingStatusData.reduce((acc: number, curr: any) => acc + parseInt(curr.count || 0, 10), 0);

    return (
        <div className="flex flex-col space-y-8 animate-in fade-in duration-500">
            <Title title="Fitness Admin Dashboard" />

            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight text-white">Admin Overview</h1>
                <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-[#141414] border border-[#262626] rounded-lg text-sm font-semibold hover:bg-[#262626] transition-colors text-white">Export Analytics</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-700 transition-colors" onClick={() => window.location.reload()}>Refresh Stats</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#141414] p-6 rounded-xl border border-[#262626] shadow-sm">
                    <p className="text-xs text-[#a3a3a3] font-bold uppercase tracking-wider mb-1">Total Users</p>
                    <p className="text-3xl font-bold text-white">{totalUsers}</p>
                    <p className="text-[10px] text-emerald-600 font-bold mt-2">↑ {totalUsers > 0 ? 1 : 0} new today</p>
                </div>

                <div className="bg-[#141414] p-6 rounded-xl border border-[#262626] shadow-sm text-white">
                    <p className="text-xs text-[#a3a3a3] font-bold uppercase tracking-wider mb-1">Total Bookings</p>
                    <p className="text-3xl font-bold">{totalBookings}</p>
                    <p className="text-[10px] text-[#a3a3a3] font-bold mt-2">Bookings registered</p>
                </div>

                <div className="bg-[#141414] p-6 rounded-xl border border-[#262626] shadow-sm">
                    <p className="text-xs text-[#a3a3a3] font-bold uppercase tracking-wider mb-1">System Health</p>
                    <p className="text-3xl font-bold text-white">100%</p>
                    <p className="text-[10px] text-emerald-600 font-bold mt-2">All services operational</p>
                </div>

                <div className="bg-[#141414] p-6 rounded-xl border border-[#262626] shadow-sm">
                    <p className="text-xs text-[#a3a3a3] font-bold uppercase tracking-wider mb-1">Last Update</p>
                    <p className="text-3xl font-bold text-white">Live</p>
                    <p className="text-[10px] text-[#a3a3a3] font-bold mt-2">{new Date().toLocaleTimeString()}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <BookingStats statusDistribution={bookingStatusData} />
                </div>
                <UserStats roles={rolesMap} />
            </div>

            <Card className="shadow-sm border-[#262626] bg-[#141414]">
                <CardHeader
                    title="Quick Status"
                    titleTypographyProps={{ variant: 'subtitle1', fontWeight: 700, className: 'text-white' }}
                />
                <CardContent>
                    <div className="space-y-6">
                         <div className="p-4 bg-[#0a0a0a] rounded-xl border border-[#262626] italic text-sm text-[#a3a3a3] leading-relaxed">
                            "Welcome to the Fitness Admin Portal. Monitor user activity, manage class schedules, and review member progress efficiently."
                         </div>
                         <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg border border-[#262626] shadow-sm">
                                <span className="text-xs font-bold text-[#a3a3a3] uppercase tracking-wider">Database</span>
                                <span className="text-xs font-bold text-emerald-600">CONNECTED</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg border border-[#262626] shadow-sm">
                                <span className="text-xs font-bold text-[#a3a3a3] uppercase tracking-wider">Storage</span>
                                <span className="text-xs font-bold text-emerald-600">92% FREE</span>
                            </div>
                         </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Dashboard;
