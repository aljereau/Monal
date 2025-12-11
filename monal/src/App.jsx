import { BrowserRouter as Router } from 'react-router-dom';
import MobileContainer from './components/MobileContainer';
import AnimatedRoutes from './components/AnimatedRoutes';

function App() {
  return (
    <Router>
      <MobileContainer>
        <AnimatedRoutes />
      </MobileContainer>
    </Router>
  )
}

export default App
