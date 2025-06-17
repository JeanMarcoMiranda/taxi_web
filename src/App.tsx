import AppRoutes from './routes/AppRoutes'
import { GlobalSheet } from './common/components/GlobalSheet/GlobalSheet';
import { SocketProvider } from './core/websocket/SocketContext';

function App() {

  return (
    <SocketProvider>
      <AppRoutes />
      <GlobalSheet />
    </SocketProvider>
  )
}

export default App