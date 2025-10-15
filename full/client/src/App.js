import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState();
  useEffect(() => {
    fetch("http://localhost:5009/")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);
  return (
    <div className="App">
      {user && (
        <div className="user">
          <h1 className="user-name">{user.name}</h1>
          <span className="user-form">{user.training}</span>
          <span className="user-form">{user.module}</span>

          {user.hobbies &&
            user.hobbies.map((item) => (
              <span className="user-items" key={item.index}>
                {item}
              </span>
            ))}
        </div>
      )}
    </div>
  );
}

export default App;
