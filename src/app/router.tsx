import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '../components/layout/RootLayout';
import { HomePage } from '../pages/Home';
import { ToolsDirectoryPage } from '../pages/ToolsDirectory';
import { CategoriesPage } from '../pages/Categories';
import { ToolPage } from '../pages/ToolPage';
import { AboutPage } from '../pages/About';
import { PrivacyPage } from '../pages/Privacy';
import { TermsPage } from '../pages/Terms';
import { ContactPage } from '../pages/Contact';
import { GuidePage } from '../pages/Guide';
import { ChangelogPage } from '../pages/Changelog';
import { ReleasesPage } from '../pages/Releases';
import { ReleaseVersionPage } from '../pages/ReleaseVersion';
import { LicensePage } from '../pages/License';
import { NotFoundPage } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'tools', element: <ToolsDirectoryPage /> },
      { path: 'tools/:slug', element: <ToolPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'guide', element: <GuidePage /> },
      { path: 'changelog', element: <ChangelogPage /> },
      { path: 'releases', element: <ReleasesPage /> },
      { path: 'releases/:tag', element: <ReleaseVersionPage /> },
      { path: 'license', element: <LicensePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
