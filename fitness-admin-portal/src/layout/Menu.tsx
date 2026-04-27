import { Menu } from 'react-admin';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import BookIcon from '@mui/icons-material/Book';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RateReviewIcon from '@mui/icons-material/RateReview';
import DashboardIcon from '@mui/icons-material/Dashboard';

export const MyMenu = () => (
    <Menu>
        <Menu.DashboardItem primaryText="Analytics" leftIcon={<DashboardIcon />} />
        <Menu.ResourceItem name="user" primaryText="Users" leftIcon={<PeopleIcon />} />
        <Menu.ResourceItem name="sessions" primaryText="Sessions" leftIcon={<EventIcon />} />
        <Menu.ResourceItem name="bookings" primaryText="Bookings" leftIcon={<BookIcon />} />
        <Menu.ResourceItem name="progress" primaryText="Progress" leftIcon={<TrendingUpIcon />} />
        <Menu.ResourceItem name="reviews" primaryText="Reviews" leftIcon={<RateReviewIcon />} />
    </Menu>
);
