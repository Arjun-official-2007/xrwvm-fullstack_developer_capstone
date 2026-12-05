import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const emoji = { positive: "😊", negative: "😞", neutral: "😐" };

const Dealer = () => {
  const { id } = useParams();
  const [dealer, setDealer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const loggedIn = sessionStorage.getItem("username");

  useEffect(() => {
    const load = async () => {
      const d = await (await fetch("/djangoapp/dealer/" + id)).json();
      if (d.status === 200) setDealer(d.dealer[0]);
      const r = await (await fetch("/djangoapp/reviews/dealer/" + id)).json();
      if (r.status === 200) setReviews(r.reviews);
    };
    load();
  }, [id]);

  return (
    <div>
      {dealer && (
        <>
          <h2>{dealer.full_name} {loggedIn && <Link className="btn btn-primary btn-sm ms-2" to={"/postreview/" + id}>Post Review</Link>}</h2>
          <h5>{dealer.city}, {dealer.address}, Zip - {dealer.zip}, {dealer.state}</h5>
        </>
      )}
      <hr />
      <h4>Reviews</h4>
      {reviews.length === 0 && <p>No reviews yet!</p>}
      <div className="row">
        {reviews.map((r) => (
          <div className="col-md-4 mb-3" key={r.id}>
            <div className="card">
              <div className="card-body">
                <div style={{ fontSize: 28 }}>{emoji[r.sentiment]}</div>
                <p className="card-text">{r.review}</p>
                <small>{r.name} - {r.car_make} {r.car_model} {r.car_year}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dealer;
