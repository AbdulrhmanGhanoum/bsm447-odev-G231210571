import { useEffect, useState } from "react";
function UseLinkApi(url) {
  const [link, setLink] = useState();

  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((json) => setLink(json));
  }, []);
  return [link];
}

export default UseLinkApi;
