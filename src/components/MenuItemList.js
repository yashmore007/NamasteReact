import { useDispatch } from "react-redux";
import { CDN_URL } from "../utils/constants";
import { addItem } from "../utils/cartSlice";

const MenuItemList = ({ menuItems }, hideAddBtn) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div>
      {menuItems.map((item) => (
        <div
          className="shadow-lg border-solid border-2 m-4 rounded-lg p-4 border-black"
          key={item.card.info.id}
        >
          <div className="flex justify-between">
            <div className="flex flex-col mb-2">
              <span className="text-lg font-bold">{item.card.info.name}</span>
              <span>
                ₹{" "}
                {item.card.info.price
                  ? item.card.info.price / 100
                  : item.card.info.defaultPrice / 100}
              </span>
            </div>
            <div className="flex flex-col">
              <img className="w-14" src={CDN_URL + item.card.info.imageId} />
              <button
                onClick={() => handleAddItem(item)}
                className="bg-gray-200 mt-2 rounded-lg"
              >
                Add +{" "}
              </button>
            </div>
          </div>
          <p className="text-sm">{item.card.info.description}</p>
        </div>
      ))}
    </div>
  );
};

export default MenuItemList;
