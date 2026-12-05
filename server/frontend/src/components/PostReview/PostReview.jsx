import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const PostReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dealer, setDealer] = useState(null);
  const [cars, setCars] = useState([]);
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const load = async () => {
      const d = await (await fetch("/djangoapp/dealer/" + id)).json();
      if (d.status === 200) setDealer(d.dealer[0]);
      const c = await (await fetch("/djangoapp/get_cars")).json();
      setCars(c.CarModels);
    };
    load();
  }, [id]);

  const submit = async () => {
    const [make, name] = model.split(" ");
    const first = sessionStorage.getItem("username");
    await fetch("/djangoapp/add_review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: first,
        dealership: Number(id),
        review,
        purchase: true,
        purchase_date: date,
        car_make: make,
        car_model: name,
        car_year: Number(year),
      }),
    });
    navigate("/dealer/" + id);
  };

  return (
    <div className="col-md-6 mx-auto">
      <h3>{dealer ? dealer.full_name : "Dealer"} - Post Review</h3>
      <textarea className="form-control mb-2" rows="5" placeholder="Write your review" value={review} onChange={(e) => setReview(e.target.value)} />
      <input className="form-control mb-2" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <select className="form-select mb-2" value={model} onChange={(e) => setModel(e.target.value)}>
        <option value="">Choose Car Make and Model</option>
        {cars.map((c, i) => <option key={i} value={c.CarMake + " " + c.CarModel}>{c.CarMake} {c.CarModel}</option>)}
      </select>
      <input className="form-control mb-2" type="number" min="2015" max="2023" placeholder="Car Year (2015-2023)" value={year} onChange={(e) => setYear(e.target.value)} />
      <button className="btn btn-primary" onClick={submit}>Post Review</button>
    </div>
  );
};

export default PostReview;
