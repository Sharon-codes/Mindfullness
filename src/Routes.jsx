import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import RouteTransition from "components/RouteTransition";
import NotFound from "pages/NotFound";
import PeerSupportForum from './pages/peer-support-forum';
import AdminAnalyticsDashboard from './pages/admin-analytics-dashboard';
import AnonymousRegistration from './pages/anonymous-registration';
import StudentDashboard from './pages/student-dashboard';
import PsychologicalScreening from './pages/psychological-screening';
import CounselorBooking from './pages/counselor-booking';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<RouteTransition><AdminAnalyticsDashboard /></RouteTransition>} />
        <Route path="/peer-support-forum" element={<RouteTransition><PeerSupportForum /></RouteTransition>} />
        <Route path="/admin-analytics-dashboard" element={<RouteTransition><AdminAnalyticsDashboard /></RouteTransition>} />
        <Route path="/anonymous-registration" element={<RouteTransition><AnonymousRegistration /></RouteTransition>} />
        <Route path="/student-dashboard" element={<RouteTransition><StudentDashboard /></RouteTransition>} />
        <Route path="/psychological-screening" element={<RouteTransition><PsychologicalScreening /></RouteTransition>} />
        <Route path="/counselor-booking" element={<RouteTransition><CounselorBooking /></RouteTransition>} />
        <Route path="*" element={<RouteTransition><NotFound /></RouteTransition>} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
