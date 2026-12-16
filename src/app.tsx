// wraps every page: put providers here
// contexts
import { UserProvider } from './contexts/user.context';
// styles
import './app.scss';

function App({ children }: { children: React.ReactNode }) {
	return <UserProvider>{children}</UserProvider>;
}

export default App;
