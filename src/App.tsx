import Nav from './components/Nav';
import TodoApp from './components/TodoApp';
import { UserProvider } from './contexts/UserContext';

function App() {
  return (
    <UserProvider>
      <Nav />
      <TodoApp />
    </UserProvider>
  );
}

export default App;
