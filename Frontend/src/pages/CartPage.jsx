import React, { useContext } from "react";
import Nav from '../components/Nav'
import { StoreContext } from "../context/StoreContext";

const CartPage = () => {
   const {cartItems,clothes_list,removeFromCart ,getTotalCartAmount}=useContext(StoreContext)
  return (
    <>
    <Nav/>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
  
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-gray-700 hidden md:table">
          <thead>
            <tr className="border-b text-sm text-gray-500">
              <th className="py-3">Items</th>
              <th className="py-3">Title</th>
              <th className="py-3">Price</th>
              <th className="py-3">Quantity</th>
              <th className="py-3">Total</th>
              <th className="py-3">Remove</th>
            </tr>
          </thead>
          {clothes_list.map((item,idx)=>{
                    if(cartItems[item._id]>0){
                        return(

          <tbody key={idx}>
            <tr className="border-b">
              <td className="py-4">
                
                <img
                  src={item.image}
                  alt="item"
                  className="w-16 h-16 object-cover rounded"
                />
              </td>
              <td className="py-4">{item.name}</td>
              <td className="py-4">{item.price}</td>
              <td className="py-4">
                <p className="w-16 border rounded px-2 py-1 text-center">{cartItems[item._id]}</p>
              </td>
              <td className="py-4">{item.price*cartItems[item._id]}</td>
              <td className="py-4">
                <button onClick={()=>removeFromCart(item._id)} className="text-red-500 hover:text-red-700 font-semibold">
                  ✕
                </button>
              </td>
            </tr>
          </tbody>
                )
                }
                })}
        </table>
        {clothes_list.map((item,idx)=>{
            if(cartItems[item._id]>0){
                return(
                    <div key={idx} className="md:hidden space-y-4">
                      <div className="border rounded-lg p-4 flex flex-col gap-3">
                        <div className="flex gap-3">
                          <img
                            src={item.image}
                            alt="item"
                            className="w-20 h-20 object-cover rounded"
                          />
                          <div className="flex-1">
                            <p className="font-medium">{item.n}</p>
                            <p className="text-sm text-gray-500">{item.pr}</p>
                          </div>
                          <button className="text-red-500 font-bold" onClick={()=>removeFromCart(item._id)} >✕</button>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-sm text-gray-600">Quantity:</p>
                          <p className="w-16 border rounded px-2 py-1 text-center">
                            {cartItems[item._id]}
                          </p>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <p>Total:</p>
                          <p>{item.price*cartItems[item._id]}</p>
                        </div>
                      </div>
                    </div>

)
}
})}
</div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
    
        <div>
          <h2 className="text-lg font-semibold mb-4">Cart Totals</h2>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between border-b pb-2">
              <span>Subtotal</span>
              <span>{getTotalCartAmount()}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span>Delivery Fee</span>
              <span>₹15</span>
            </div>
            <div className="flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>{getTotalCartAmount()+15}</span>
            </div>
          </div>
          <button className="mt-6 w-full bg-[tomato] text-white font-semibold py-3 rounded-lg hover:bg-[#e63946] transition">
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div>
          <p className="mb-3 text-gray-700 text-sm">
            If you have a promo code, Enter it here
          </p>
          <div className="flex">
            <input
              type="text"
              placeholder="promo code"
              className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 outline-none"
              />
            <button className="bg-black text-white px-6 rounded-r-md hover:bg-gray-800 transition">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CartPage;
