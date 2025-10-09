import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [resListDuplicate, setresListDuplicate] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [resListDuplicate2, setresListDuplicate2] = useState([]);

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  console.log(resListDuplicate);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.9974533&lng=73.78980229999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();

    // console.log(json);

    setresListDuplicate(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );

    setresListDuplicate2(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  const isOnline = useOnlineStatus();

  if (!isOnline)
    return (
      <h1>
        Looks like you are offline! please check your internet connection!
      </h1>
    );

  const { loggedInUser, setUserInfo } = useContext(UserContext);

  return resListDuplicate.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter flex items-center justify-center">
        <div className="search flex items-center my-4">
          <input
            data-testid="searchInput"
            type="text"
            className="search-box border border-solid border-black rounded-md p-0.5"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            onClick={() => {
              const filteredList = resListDuplicate2.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setresListDuplicate(filteredList);
            }}
            className="search-btn ml-4 bg-slate-200 rounded-md  p-0.5"
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn ml-4 bg-slate-200 rounded-md p-0.5"
          onClick={() => {
            const filteredList = resListDuplicate.filter((restaurant) => {
              return restaurant.info.avgRating > 4.3;
            });
            setresListDuplicate(filteredList);
          }}
        >
          Top Rated Restaurants
        </button>

        <label className="ml-2" htmlFor="userInput">
          Username
        </label>
        <input
          value={loggedInUser}
          onChange={(e) => setUserInfo(e.target.value)}
          id="userInput"
          className="ml-4 bg-slate-200 rounded-md p-0.5"
        />
      </div>
      <div className="flex flex-wrap">
        {resListDuplicate.map((res) => {
          return (
            <Link key={res.info.id} to={"/restaurants/" + res.info.id}>
              {res.info.isOpen ? (
                <RestaurantCardPromoted resData={res} />
              ) : (
                <RestaurantCard resData={res} />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
