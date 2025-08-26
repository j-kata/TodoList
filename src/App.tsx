import { useState } from 'react';
import { defaultUser, type User } from './types/User';
import Nav from './components/Nav';

function App() {
  const [user] = useState<User>(defaultUser);
  return (
    <>
      <Nav user={user} />
    </>
  );
}

export default App;
