import PropTypes from "prop-types";

import backImg from "../../assets/bg-shadow.png";
import cricketImg from "../../assets/banner-main.png";
const Header = ({handleAddCoin}) => {
  return (
    <div 
      className="bg-black w-full h-[550px] bg-cover bg-center flex justify-center items-center  rounded-xl"
      style={{ backgroundImage: `url(${backImg})` }}
    >
      <div className=" w-3/4 flex flex-col  items-center justify-center gap-y-4">
        <img src={cricketImg} alt="cricketImg" />
        <h1 className="text-3xl font-bold text-white">Assemble Your Ultimate Dream 11 Cricket Team</h1>
        <p className="text-xl font-medium text-gray-500">Beyond Boundaries Beyond Limits</p>
        <button onClick={()=> handleAddCoin(10000000)} className="btn text-lg bg-gradient-to-r from-purple-500 to-pink-500 border-[#4338ca]">Claim Free Credit</button>
      </div>
    </div>
  );
};

Header.propTypes = {
  handleAddCoin: PropTypes.func,
};

export default Header;
