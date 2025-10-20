import SPlayer from "../SPlayer/SPlayer";
import PropTypes from "prop-types";

const SelectedPlayers = ({handelPage, selectedPl, handleDelPlayer}) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Selected Player ({selectedPl.length}/6)</h1>
        <div className="flex border rounded-lg overflow-hidden w-60 mb-4 ">
          <button
            className={
              "px-4 py-2 w-1/2 text-lg transition-all  bg-white text-gray-400 "
            }
            onClick={handelPage}
          >
            Available
          </button>
          <button
            className={
              "px-4 py-2 w-1/2 text-lg font-bold transition-all bg-yellow-300 text-black"
            }
            onClick={handelPage}
          >
            Selected({selectedPl.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1">
        {selectedPl.map(player => <SPlayer player={player} key={player.id} handleDelPlayer={handleDelPlayer}></SPlayer>)}
      </div>
    </div>
  );
};

SelectedPlayers.propTypes ={
  handelPage: PropTypes.func,
  selectedPl: PropTypes.array,
  handleDelPlayer: PropTypes.func
}

export default SelectedPlayers;
