import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;

  console.log("resData", resData);
  const { cloudinaryImageId, name, cuisines, avgRating } = resData.info;
  const { deliveryTime } = resData.info.sla;
  return (
    <div
      data-testid="resCard"
      className="w-52 m-4 p-2 bg-slate-100 h-96 rounded-lg hover:bg-slate-300"
    >
      <img
        className="w-54 h-52 rounded-lg"
        alt="pizza-pic"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3 className="font-bold text-lg"> {name}</h3>
      <h4 className="res-menu">{cuisines.join(", ")}</h4>
      <h4 className="res-stars">{avgRating} stars</h4>
      <h4 className="res-eta">{deliveryTime} min</h4>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
