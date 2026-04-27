import { Admin, Resource } from 'react-admin';
import { dataProvider } from './providers/dataProvider';
import { authProvider } from './auth/authProvider';
import { MyLayout } from './layout/Layout';
import Dashboard from './dashboard/Dashboard';
import MyLoginPage from './auth/LoginPage';
import { darkTheme } from './theme';

import users from './resources/users';
import sessions from './resources/sessions';
import bookings from './resources/bookings';
import progress from './resources/progress';
import reviews from './resources/reviews';
import trainers from './resources/trainers';

import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import BookIcon from '@mui/icons-material/Book';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RateReviewIcon from '@mui/icons-material/RateReview';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <Admin
      title="FITNESS ADMIN"
      dataProvider={dataProvider}
      authProvider={authProvider}
      dashboard={Dashboard}
      layout={MyLayout}
      theme={darkTheme}
      loginPage={MyLoginPage}
      requireAuth
    >
      <Resource
        name="user"
        {...users}
        icon={PeopleIcon}
        options={{ label: 'Members' }}
      />
      <Resource
        name="trainers"
        {...trainers}
        icon={PeopleIcon}
        options={{ label: 'Trainers' }}
      />
      <Resource
        name="sessions"
        {...sessions}
        icon={EventIcon}
        options={{ label: 'Schedule' }}
      />
      <Resource
        name="bookings"
        {...bookings}
        icon={BookIcon}
        options={{ label: 'Bookings' }}
      />
      <Resource
        name="progress"
        {...progress}
        icon={TrendingUpIcon}
        options={{ label: 'Progress' }}
      />
      <Resource
        name="reviews"
        {...reviews}
        icon={RateReviewIcon}
        options={{ label: 'Feedback' }}
      />
    </Admin>
  );
}
