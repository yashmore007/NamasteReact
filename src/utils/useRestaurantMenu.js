import { useState, useEffect } from "react";
import { RESMENU_API } from "./constants";

const useRestaurantMenu = (resId) => {
  const [resData, setResData] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const data = await fetch(RESMENU_API + resId);

    const json = await data.json();

    setResData(json.data);
  };

  return resData;
};

export default useRestaurantMenu;
