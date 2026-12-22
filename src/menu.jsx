
import { useState } from "react";
import "./Menu.css";

const categories = [
  {
    name: "Entrantes",
    dishes: [
      {
        name: "Croquetas caseras",
        description: "Croquetas cremosas de jamón ibérico",
        price: "14 €",
      },
      {
        name: "Ensalada de temporada",
        description: "Verduras frescas, frutos secos y vinagreta de la casa",
        price: "16 €",
      },
      {
        name: "Tartar de salmón",
        description: "Salmón fresco, aguacate y aliño cítrico",
        price: "19 €",
      },
    ],
  },
  {
    name: "Principales",
    dishes: [
      {
        name: "Arroz meloso de montaña",
        description: "Arroz cremoso con setas y verduras de temporada",
        price: "24 €",
      },
      {
        name: "Solomillo de ternera",
        description: "Solomillo a la brasa con patatas y salsa de vino tinto",
        price: "28 €",
      },
      {
        name: "Merluza al horno",
        description: "Merluza fresca con verduras y aceite de hierbas",
        price: "25 €",
      },
    ],
  },
  {
    name: "Postres",
    dishes: [
      {
        name: "Tarta de queso",
        description: "Tarta cremosa con frutos rojos",
        price: "9 €",
      },
      {
        name: "Crema catalana",
        description: "Crema tradicional con azúcar caramelizado",
        price: "8 €",
      },
      {
        name: "Chocolate y avellana",
        description: "Postre de chocolate negro y praliné de avellana",
        price: "10 €",
      },
    ],
  },
];

const tastingMenu = [
  {
    number: "01",
    name: "Bienvenida",
    description: "Pequeño aperitivo de temporada",
  },
  {
    number: "02",
    name: "El huerto",
    description: "Verduras de temporada y sabores frescos",
  },
  {
    number: "03",
    name: "La montaña",
    description: "Setas, aromas de bosque y producto local",
  },
  {
    number: "04",
    name: "El mar",
    description: "Pescado fresco con acompañamiento delicado",
  },
  {
    number: "05",
    name: "La brasa",
    description: "Carne seleccionada cocinada a fuego lento",
  },
  {
    number: "06",
    name: "El final dulce",
    description: "Postre de la casa y pequeños bocados",
  },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState("carta");

  return (
    <main className="menu-page">
      <section className="menu-hero">
        <p className="menu-eyebrow">AUBADA · COCINA DE TEMPORADA</p>
        <h1>Nuestra propuesta gastronómica</h1>
        <p>
          Una cocina que nace del producto, respeta la temporada
          y encuentra inspiración en el paisaje que nos rodea.
        </p>
      </section>

      <div className="menu-tabs">
        <button
          className={`menu-tab ${activeTab === "carta" ? "active" : ""}`}
          onClick={() => setActiveTab("carta")}
        >
          La carta
        </button>

        <button
          className={`menu-tab ${activeTab === "degustacion" ? "active" : ""}`}
          onClick={() => setActiveTab("degustacion")}
        >
          Menú degustación
        </button>
      </div>

      {activeTab === "carta" && (
        <section className="menu-content">
          {categories.map((category) => (
            <div className="menu-category" key={category.name}>
              <h2>{category.name}</h2>

              <div className="menu-dishes">
                {category.dishes.map((dish) => (
                  <article className="menu-dish" key={dish.name}>
                    <div className="dish-info">
                      <h3>{dish.name}</h3>
                      <p>{dish.description}</p>
                    </div>

                    <span className="dish-price">{dish.price}</span>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {activeTab === "degustacion" && (
        <section className="tasting-content">
          <div className="tasting-heading">
            <p className="menu-eyebrow">Una experiencia en seis pasos</p>
            <h2>Menú degustación</h2>
            <p>
              Un recorrido por los sabores de nuestra cocina,
              guiado por el producto y la temporada.
            </p>
            <span className="tasting-price">58 € por persona</span>
          </div>

          <div className="tasting-courses">
            {tastingMenu.map((course) => (
              <article className="tasting-course" key={course.number}>
                <span className="course-number">{course.number}</span>

                <div>
                  <h3>{course.name}</h3>
                  <p>{course.description}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="tasting-note">
            El menú puede variar según la temporada y la disponibilidad
            de los productos. Consultar opciones para alergias e intolerancias.
          </p>
        </section>
      )}
    </main>
  );
}
