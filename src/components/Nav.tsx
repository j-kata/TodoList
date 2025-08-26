import type { User } from '../types/User';

interface NavProps {
  user: User;
}

const Nav = ({ user }: NavProps) => {
  return (
    <nav className='nav'>
      <div className='container'>
        <div className='nav__wrapper'>
          <h1 className='nav__logo'>Todo List</h1>
          <div className='nav-user'>
            <span className='nav-user__name'>{user.name}</span>
            <div className='nav-user__avatar'>
              {user.image ? (
                <img src={user.image} alt={user.name} />
              ) : (
                <span>{user.name[0]}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
