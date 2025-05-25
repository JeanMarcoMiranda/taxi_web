import AppRoutes from './routes/AppRoutes'
import { useSocket } from './core/websocket';
import { GlobalSheet } from './common/components/GlobalSheet/GlobalSheet';

function App() {

  // Solo necesitamos importar useSocket para iniciar la conexión
  // La conexión se establece automáticamente al usar el hook
  const { connectionStatus } = useSocket();

  return (
    <>
      <AppRoutes />
      <GlobalSheet />
    </>
  )
}

export default App