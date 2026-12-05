import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Dealers = () => {
  const [dealers, setDealers] = useState([]);
  const [states, setStates] = useState([]);
  const [selected, setSelected] = useState("All");
  const loggedIn = sessionStorage.getItem("username");

  const load = async (state) => {
    const url = state === "All" ? "/djangoapp/get_dealers" : "/djangoapp/get_dealers/" + state;
    const res = await fetch(url);
    const json = await res.json();
    if (json.status === 200) {
      setDealers(json.dealers);
      if (state === "All") {
        setStates(Array.from(new Set(json.dealers.map((d) => d.state))).sort());
      }
    }
  };

  useEffect(() => {
    load("All");
  }, []);

  const onChange = (e) => {
    setSelected(e.target.value);
    load(e.target.value);
  };

  return (
    <div>
      <h3>Dealerships</h3>
      <select className="form-select w-auto mb-3" value={selected} onChange={onChange}>
        <option value="All">All States</option>
        {states.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Dealer Name</th><th>City</th><th>Address</th><th>Zip</th><th>State</th>{loggedIn && <th>Review Dealer</th>}</tr>
        </thead>
        <tbody>
          {dealers.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td><Link to={"/dealer/" + d.id}>{d.full_name}</Link></td>
              <td>{d.city}</td>
              <td>{d.address}</td>
              <td>{d.zip}</td>
              <td>{d.state}</td>
              {loggedIn && <td><Link to={"/postreview/" + d.id}>Review Dealer</Link></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dealers;
