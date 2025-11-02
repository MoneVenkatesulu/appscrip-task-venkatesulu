import { useState, useEffect } from "react";
import axios from "axios";

import { fetchStatusConstants } from "../constants";

function useDataFetching(url) {
  const [data, setData] = useState({
    fetchedData: null,
    fetchStatus: fetchStatusConstants.inProgress,
    errorMsg: "",
  });

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.get(url);

        setData((prev) => ({
          ...prev,
          fetchedData: data,
          fetchStatus: fetchStatusConstants.success,
        }));
      } catch (e) {
        console.error(`Error: ${e.message}`);

        setData((prev) => ({
          ...prev,
          fetchStatus: fetchStatusConstants.failure,
          errorMsg: e.message,
        }));
      }
    };

    getData();
  }, [url]);

  return data;
}

export default useDataFetching;
