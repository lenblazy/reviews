import { useEffect, useState } from "react";
import reviews from "./data";

const App = () => {
  const [index, setIndex] = useState(1);

  const { name, job, image, text } = reviews[index];

  return (
    <div>
      <h2>Reviews Starter</h2>
      <h5>{name}</h5>
    </div>
  );
};
export default App;
