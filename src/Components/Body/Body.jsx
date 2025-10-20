import { useEffect, useState } from "react";
import AvailablePlayers from "../AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "../SelectedPlayers/SelectedPlayers";
import { topCenterError, topCenterSuccess, topRightWarning } from "../../Utils/toast";
import PropTypes from "prop-types";

const Body = ({coin, handleDedCoin, handleAddCoin}) => {
  let [available, setPage] = useState(true); // available ->true, selected ->false
  let [players, setPlayers] = useState([]);
  let [selectedPl, setSelectedPl] =useState([]);

  let handelPage = () => {
    setPage(!available);
  };
  let handleAddPlayer=(player)=>{
    const isPresent = selectedPl.some(p => p.id == player.id);
    if(isPresent){
      topCenterError("Player Already Purchased");
    }
    else if(selectedPl.length >=6){
      topCenterError("Maximum Player Purchased");
    }
    else if(player.price > coin){
      topCenterError("Not Enough Money");
    }
    else{
      setSelectedPl([...selectedPl, player]);
      handleDedCoin(player.price);
      topCenterSuccess("Player Added");
    }
  }

  let handleDelPlayer =(player) =>{
    setSelectedPl((Prev)=>{
      return Prev.filter(pl => pl.id != player.id);
    })
    handleAddCoin(player.price);
    topRightWarning("Player Removed From Team");
  }
  
  useEffect(()=>{
    fetch('players.json')
        .then(res => res.json())
        .then(data => setPlayers(data));
  },[])

  return (
    <div className="mt-10">
      {available ? (
        <AvailablePlayers handelPage={handelPage} players={players} selectedPl={selectedPl} handleAddPlayer={ handleAddPlayer} ></AvailablePlayers>
      ) : (
        <SelectedPlayers handelPage={handelPage} selectedPl={selectedPl} handleDelPlayer={handleDelPlayer}></SelectedPlayers>
      )}
    </div>
  );
};

Body.propTypes={
  coin: PropTypes.number,
  handleAddCoin: PropTypes.func,
  handleDedCoin: PropTypes.func,
}

export default Body;
