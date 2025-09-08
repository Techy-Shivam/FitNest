import {clothes_list} from '../assets/assets';
import ClothesCard from './ClothesCard ';

const Items = ({ category }) => {

  const filteredItems =
    category === 'All'
      ? clothes_list
      : clothes_list.filter((item) => item.category === category);

  return (
    <div className="px-9 md:px-8">
      <h2 className="font-['Archivo'] text-[max(2vw,24px)] text-[#262626] font-medium">
        Clothes Collection
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {filteredItems.map((item) => (
          <div key={item._id}>
            <ClothesCard
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              rating={item.rating}
              image={item.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Items;
