import './food.css'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

function Food() {
  const navigate = useNavigate();

  const food1 = "Pizza";
  let i = 0;
  const food2 = "Burger";
  const food3 = "Salad"; 
  const [submitted, setSubmitted] = useState(false);
useEffect(() => {
  window.addEventListener("keydown", key);
  return () => {
    window.removeEventListener("keydown", key);
  };
}, []);

const key = (e) => {
    if (e.code === "Space" && i%2==0) {
      setSubmitted(true);
    }
    else if(e.code === "Space" && i%2!==0){
      setSubmitted(false);
    }
    i++;
  };

  const click=(e) => {
    if(e.target.textContent === "CLICK ME"){
      e.target.textContent = "Clicked!";
    } else {
      e.target.textContent = "CLICK ME";
    }
  }

  return (
    <>
    {submitted && <h2>Key Pressed</h2>}
      <div>
        <h1 className="foodtitle">My Favorite Foods</h1>
        <ul>
          <li>{food1}</li>
          <li>{food2}</li>
          <li>{food3}</li>
        </ul>
      </div>

      <div className="foodimage1">
        <img className="foodimage" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Good_Food_Display_-_NCI_Visuals_Online.jpg/500px-Good_Food_Display_-_NCI_Visuals_Online.jpg" alt="Delicious Food" />
      </div>

      <div className="button">

        <button onClick={() => navigate('/menu')} className="foodbutton"><b>Order Now</b></button>
        <button onDoubleClick={(e) => click(e)} className="foodbutton"><b>CLICK ME</b></button>
        <button onMouseEnter={(e)=>e.target.style.backgroundColor = 'rgb(255, 0, 0)'} onMouseLeave={(e)=>e.target.style.backgroundColor = 'rgb(0, 0, 0)'} className="foodbutton"><b>Hover Me</b></button>
      </div>
    </>
  );
}
 
export default Food;