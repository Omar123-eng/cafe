import React, { useState } from "react";
import "./App.css";

function App() {
  const hotDrinks = [
    { name: "قهوة تركي", price: "25 EGP", img: "https://tse2.mm.bing.net/th/id/OIP.rcCRIInyfS4qjH3cz2IkwgHaHa?r=0&cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "كابتشينو", price: "40 EGP", img: "https://tse2.mm.bing.net/th/id/OIP.drDkVBBOU1zNn2UIxCBTsQHaE8?r=0&cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "شاي ", price: "20 EGP", img: "https://tse1.mm.bing.net/th/id/OIP.pdwv-vcYSW-xbQk-3frbbwHaE8?r=0&cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "نسكافيه", price: "30 EGP", img: "https://th.bing.com/th/id/R.f0da11bfe36046dc5dd546e4a0747553?rik=GYjV4wYt0x344g&pid=ImgRaw&r=0" },
    { name: "سحلب", price: "35 EGP", img: "https://tse3.mm.bing.net/th/id/OIP.p-NCli13Clmm8oxiXzfThgHaEK?r=0&cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" },
  ];

  const coldDrinks = [
    { name: "آيس كوفي", price: "35 EGP", img: "https://www.elbalad.news/UploadCache/libfiles/949/1/600x338o/445.jpg" },
    { name: "فرابتشينو", price: "45 EGP", img: "https://tse2.mm.bing.net/th/id/OIP.804650gRjZsrkdZKecs7cAHaHa?r=0&cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "موهيتو", price: "40 EGP", img: "https://tareket3mal.com/Content/Admin/Uploads/Articles/View/30707/%D8%B7%D8%B1%D9%8A%D9%82%D8%A9-%D8%B9%D9%85%D9%84-%D9%85%D9%88%D9%87%D9%8A%D8%AA%D9%88.webp" },
    { name: "ميلك شيك فراولة", price: "50 EGP", img: "https://kitchen.sayidaty.net/uploads/small/1e/1e7d1f192ec67acb77652e90ee5e869d_w750_h750.jpg" },
    { name: "سموذي مانجو", price: "55 EGP", img: "https://images.akhbarelyom.com/images/images/large/20220508173718161.jpg" },
  ];

  const [activeMenu, setActiveMenu] = useState(null); 

  const toggleMenu = (type) => {
    if (activeMenu === type) {
      setActiveMenu(null); 
    } else {
      setActiveMenu(type); 
    }
  };

  return (
    <div className="app">
      <h1 className="title">Omar cafe☕</h1>

      <div className="buttons">
        <button onClick={() => toggleMenu("hot")}>Hot drinks</button>
        <button onClick={() => toggleMenu("cold")}>Cold drinks</button>
      </div>

      <div className="drinks">
        {activeMenu === "hot" && (
          <div className="drink-grid">
            {hotDrinks.map((drink, i) => (
              <div className="card" key={i}>
                <img src={drink.img} alt={drink.name} />
                <h3>{drink.name}</h3>
                <p>{drink.price}</p>
              </div>
            ))}
          </div>
        )}

        {activeMenu === "cold" && (
          <div className="drink-grid">
            {coldDrinks.map((drink, i) => (
              <div className="card" key={i}>
                <img src={drink.img} alt={drink.name} />
                <h3>{drink.name}</h3>
                <p>{drink.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;