import { NavLink } from 'react-router-dom';
import { Icons } from './../../services/iconService.jsx';

function NavBar() {
    const activeColor = '#C0392B';
    const inactiveColor = '#FFFFFF';

    return (
        <nav className="navbar">
            <ul>
                <li>
                    <NavLink to="/" end>
                        {({ isActive }) => (
                            <div className="menuIcon">
                                <Icons type='pin' border={'#000000'} hatching={isActive ? activeColor : inactiveColor} size={30}></Icons>
                                Carte
                            </div>
                        )}
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/inventory">
                        {({ isActive }) => (
                            <div className="menuIcon">
                                <Icons type='sticker' border={'#000000'} hatching={isActive ? activeColor : inactiveColor} size={30}></Icons>
                                Inventaire
                            </div>
                        )}
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/ranking">
                        {({ isActive }) => (
                            <div className="menuIcon">
                                <Icons type='classement' border={'#000000'} hatching={inactiveColor} size={30}></Icons>
                                Classement
                            </div>
                        )}
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/profile">
                        {({ isActive }) => (
                            <div className="menuIcon">
                                <Icons type='profile' border={'#000000'} hatching={inactiveColor} size={30}></Icons>
                                Profil
                            </div>
                        )}
                    </NavLink>
                </li>
            </ul>
        </nav >

    );
}

export default NavBar

