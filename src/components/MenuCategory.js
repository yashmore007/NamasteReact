import { useState } from "react";
import MenuItemList from "./MenuItemList";

const MenuCategory = ({ menuData, showItems, setShowIndex }) => {
  // console.log(menuData);

  const itemCardsFiltered = menuData.categories
    .filter((obj) => obj.itemCards)
    .map((objNew) => objNew.itemCards);

  const itemCardsMerged = itemCardsFiltered.flat();

  const handleClick = () => {
    setShowIndex();
  };

  return (
    <div className="">
      <div className="bg-slate-100 rounded-xl shadow-lg w-[40rem] m-1 p-4 ">
        <div
          className="flex justify-between cursor-pointer"
          onClick={handleClick}
        >
          <span className="text-xl font-bold">
            {menuData.title} ({itemCardsMerged.length})
          </span>
          <span className="cursor-pointer">⬇️</span>
        </div>

        {showItems && <MenuItemList menuItems={itemCardsMerged} />}
      </div>
    </div>
  );
};

export default MenuCategory;
