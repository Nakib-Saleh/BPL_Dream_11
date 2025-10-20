import PropTypes from "prop-types";
import APlayer from "../APlayer/APlayer";

const AvailablePlayers = ({ handelPage, players,  handleAddPlayer,selectedPl }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Available Players</h1>
        <div className="flex border rounded-lg overflow-hidden w-60 mb-4">
          <button
            className={
              "px-4 py-2 w-1/2 text-lg font-bold transition-all bg-yellow-300 text-black"
            }
            onClick={handelPage}
          >
            Available
          </button>
          <button
            className={
              "px-4 py-2 w-1/2 text-lg transition-all  bg-white text-gray-400"
            }
            onClick={handelPage}
          >
            Selected({selectedPl.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-9">
        {players.map((player) => (
          <APlayer player={player} key={player.id}  handleAddPlayer={ handleAddPlayer}></APlayer>
        ))}
      </div>
    </div>
  );
};

AvailablePlayers.propTypes={
  handelPage: PropTypes.func,
  players: PropTypes.array,
  handleAddPlayer: PropTypes.func,
  selectedPl: PropTypes.array,
}

export default AvailablePlayers;
