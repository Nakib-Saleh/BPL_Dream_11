import PropTypes from "prop-types";
import cricket from '../../assets/logo.png'


const Navbar = ({coin}) => {
  return (
    <div className="navbar bg-white/30 backdrop-blur-lg w-full rounded-lg sticky top-0 z-50 pl-4">
      <img src={cricket}></img>
      <div className="navbar-end flex-1 flex justify-end gap-4">
        <a>Home</a>
        <a>Fixture</a>
        <a>Teams</a>
        <a>Schedules</a>
        <a className="btn btn-lg text-lg" >{coin} Coin <i className="fa-solid fa-coins"></i></a>
      </div>
    </div>
  );
};

Navbar.propTypes = {
  coin: PropTypes.number,
};

export default Navbar;
