import PropTypes from "prop-types";

const APlayer = ({ player, handleAddPlayer }) => {
  const {
    name,
    country,
    role,
    battingStyle,
    bowlingStyle,
    rating,
    price,
    image,
  } = player;

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 ">
      <img src={image} alt={name} className="w-full object-cover rounded-lg" />

      <div className="mt-5 mb-5">
        <h3 className="text-3xl font-semibold">{name}</h3>
        <div className="flex justify-between items-center">
          <p className="text-lg text-gray-500">{country}</p>
          <span className="btn btn-sm text-lg">{role}</span>
        </div>
      </div>
      <hr />

      <div className="mt-4 space-y-2 text-xl">
        <p>
          <b>Rating:</b> {rating}
        </p>
        {battingStyle && (
          <p>
            <b>Batting:</b> {battingStyle}
          </p>
        )}
        {bowlingStyle && (
          <p>
            <b>Bowling:</b> {bowlingStyle}
          </p>
        )}
        <div className="flex justify-between items-center">
          <p>
            <strong>Price:</strong> {price.toLocaleString()}
          </p>
          <button
            onClick={() => handleAddPlayer(player)}
            className="btn btn-md hover:bg-blue-400 hover:text-white text-lg"
          >
            Choose Player
          </button>
        </div>
      </div>
    </div>
  );
};


APlayer.propTypes = {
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
  handleAddPlayer: PropTypes.func.isRequired,
};

export default APlayer;
