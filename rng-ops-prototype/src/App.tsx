import { createHashRouter, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { Overview } from '@/pages/Overview'
import { ProcessArea } from '@/pages/ProcessArea'
import { Alarms } from '@/pages/Alarms'
import { Trends } from '@/pages/Trends'
import { Assets } from '@/pages/Assets'
import { Events } from '@/pages/Events'
import { Plant3D } from '@/pages/Plant3D'

/**
 * Hash routing keeps the prototype trivially hostable — open the built
 * index.html from anywhere (file://, a static bucket, a laptop demo) and
 * deep links to /alarms or a process screen still resolve.
 */
export const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Overview /> },
      { path: 'process', element: <Navigate to="/process/digester-1" replace /> },
      { path: 'process/:slug', element: <ProcessArea /> },
      { path: 'alarms', element: <Alarms /> },
      { path: 'trends', element: <Trends /> },
      { path: 'assets', element: <Assets /> },
      { path: 'events', element: <Events /> },
      { path: 'plant-3d', element: <Plant3D /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
