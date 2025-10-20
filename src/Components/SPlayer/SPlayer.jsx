import PropTypes from "prop-types";

const SPlayer = ({ player, handleDelPlayer }) => {
  const { name, country, role, battingStyle, bowlingStyle, rating, price, image } = player;

  return (
    <div>
      <div className="w-full bg-white shadow-md rounded-2xl p-4 flex justify-between mb-5">
        <div className="flex">
          <img className="w-20 object-cover rounded-md" src={image} alt={name} />
          <div className="ml-4">
            <h3 className="text-2xl font-bold">{name}</h3>
            <p>{role}</p>
          </div>
        </div>
        <button onClick={() => handleDelPlayer(player)} className="btn btn-md text-lg">
          <i className="fa-solid fa-trash text-red-700"></i>
        </button>
      </div>
    </div>
  );
};


SPlayer.propTypes = {
  player: PropTypes.shape({
    name: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    battingStyle: PropTypes.string,
    bowlingStyle: PropTypes.string,
    rating: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  handleDelPlayer: PropTypes.func.isRequired,
};

export default SPlayer;
