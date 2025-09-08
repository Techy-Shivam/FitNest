import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { useContext } from 'react';
import { assets } from '../assets/assets';

const ClothesCard = ({ id, name, price, rating, description, image }) => {
  const navigate = useNavigate();
  const { cartItems, addtoCart, removeFromCart } = useContext(StoreContext);

  const handleCardClick = () => {
    navigate(`/`);
  };

  return (
    <div
      className="w-[92%] md:w-full bg-white shadow-lg rounded-2xl flex flex-col items-center 
                 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative w-full flex justify-center p-4">
        <img
          src={image}
          alt={name}
          className="w-full h-[250px] p-1 object-cover rounded-xl"
        />

        
        {!cartItems[id] ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              addtoCart(id);
            }}
            className="absolute bottom-4 right-4 w-10 h-10  flex items-center justify-center 
               bg-[#d7d3d3e1] rounded-full text-tomato text-4xl font-medium
               hover:scale-110 transition-transform duration-200"
          >
            +
          </button>
        ) : (
          <div
            className="absolute text-3xl bottom-4 right-4 flex items-center gap-2 px-3 py-1 
                       bg-[#ffffffd3]  rounded-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => removeFromCart(id)}
              className="text-red-500 text-4xl font-bold hover:scale-110 transition-transform"
            >
              -
            </button>
            <p className="font-semibold">{cartItems[id]}</p>
            <button
              onClick={() => addtoCart(id)}
              className="text-green-500 text-4xl font-bold hover:scale-110 transition-transform"
            >
              +
            </button>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="px-5 py-4 w-full text-center">
        <p className="text-lg md:text-xl font-semibold text-gray-800">{name}</p>

        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="text-sm font-medium text-yellow-600">{rating}</span>
          <img src={assets.rating_starts} alt="Rating" className="w-[70px]" />
        </div>

        <p className="text-gray-600 text-sm md:text-base mt-2">{description}</p>

        <p className="text-tomato text-xl md:text-2xl font-bold mt-3">₹ {price}</p>
      </div>
    </div>
  );
};

export default ClothesCard;
