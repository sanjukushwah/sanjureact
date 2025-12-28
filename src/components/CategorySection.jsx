// import React from 'react'
import ManCategory from "../assets/images/men.png";
import WomenCategory from "../assets/images/women.png";
import KidCategory from "../assets/images/kid.png";
const categories = [
  {
    title: "Men",
    imageUrl: ManCategory,
  },
  {
    title: "Women",
    imageUrl: WomenCategory,
  },
  {
    title: "Kids",
    imageUrl: KidCategory,
  },
];

const CategorySection = () => {
  return (
    <>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 cursor-pointer">
        {categories.map((category, index) => (
          <div
            key={index}
            className="relative h-65 transform transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <img
              src={category.imageUrl}
              alt=""
              // className="w-full h-full object-cover rounded-lg  shadow-md"
              className=" w-full h-full object-cover rounded-lg shadow-md"
            />
            <div className="absolute top-80 left-12">
              <p className="text-xl font-bold">{category.title}</p>
              <p className="text-gray-600">View All</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default CategorySection;
