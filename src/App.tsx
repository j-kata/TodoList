import Nav from './components/Nav';
import TodoApp from './components/TodoApp';
import { TodoProvider } from './contexts/TodoContext';
import { UserProvider } from './contexts/UserContext';

function App() {
  return (
    <UserProvider>
      <Nav />
      <TodoProvider>
        <TodoApp />
      </TodoProvider>
    </UserProvider>
  );
}

export default App;
