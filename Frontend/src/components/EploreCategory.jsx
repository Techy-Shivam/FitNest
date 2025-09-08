import React from 'react'
import { Category_List } from '../assets/assets';

const ExploreCategory = ({ category, setcategory }) => {
    
  return (
    <div
      id="explore-category"
      className="flex flex-col gap-5 px-9 py-12 md:px-8 md:py-10"
    >
      <h1 className="text-[25px] text-center text-[#262626] font-medium font-['Archivo'] md:text-[45px] md:text-center">
        Explore our collections
      </h1>

      <p className="font-['Archivo'] max-w-[80%] text-[16px] text-[#686767] md:max-w-full p-1 md:text-[18px] md:text-justify">
        Discover the power of movement with FitNest—where style meets performance. Our clothing is designed for comfort, confidence, and versatility, whether you're working out or winding down. With sleek designs and breathable fabrics, FitNest helps you look sharp and feel unstoppable.

      </p>

      <div
        className="flex flex-wrap items-center justify-evenly gap-5 pt-8 text-center 
                   max-[1050px]:flex-nowrap max-[1050px]:overflow-x-auto max-[1050px]:scrollbar-hide
                   md:justify-evenly md:gap-5 md:pb-4 md:snap-x md:overflow-x-auto md:scrollbar-hide"
      >
        {Category_List.map((item, index) => (
          <div
            key={index}
            onClick={() =>
              setcategory((prev) =>
                prev === item.category_name ? 'All' : item.category_name
              )
            }
            className="flex flex-col items-center  flex-shrink-0 md:snap-center"
          >
            <img
              src={item.category_image}
              alt={item.category_name}
              className={`h-[130px] md:h-[200px]  cursor-pointer rounded-full  transition-all duration-200 active:scale-105 ${
                category === item.category_name
                  ? ' p-[10px_15px]'
                  : ''
              }`}
            />
            <p className="mt-2 text-[max(1.4vw,16px)] cursor-pointer text-[#747474] font-semibold font-['Archivo']">
              {item.category_name}
            </p>
          </div>
        ))}
      </div>

      <hr className="my-2 h-[2px] border-none bg-[#E2E2E2]" />
    </div>
  )
}

export default ExploreCategory
