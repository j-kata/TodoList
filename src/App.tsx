import { useState } from 'react';
import { defaultUser, type User } from './types/User';
import Nav from './components/Nav';
import TodoApp from './components/TodoApp';

function App() {
  const [user] = useState<User>(defaultUser);
  return (
    <>
      <Nav user={user} />
      <TodoApp user={user} />
    </>
  );
}

export default App;
