import AppRoutes from './routes/AppRoutes'
import { GlobalSheet } from './common/components/globalSheet/GlobalSheet';
import { SocketProvider } from './core/websocket/SocketContext';
import { GlobalDialog } from './common/components/GlobalDialog/GlobalDialog';

function App() {

  return (
    <SocketProvider>
      <AppRoutes />
      <GlobalSheet />
      <GlobalDialog />
    </SocketProvider>
  )
}

export default App