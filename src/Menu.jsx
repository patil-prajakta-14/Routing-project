import React from "react";

const pizzas = [
    { id: 1, image: '/illustration/Margherita-Pizza.webp', name: "Margherita", description: "Tomato, fresh mozzarella, basil, extra-virgin olive oil.", price: "₹299" },
    { id: 2, image: '/illustration/Pepperoni.jpg', name: "Pepperoni", description: "Tomato, mozzarella, spicy pepperoni, oregano.", price: "₹399" },
    { id: 3, image: '/illustration/Veggie Delight.jpeg', name: "Veggie Delight", description: "Tomato, mozzarella, bell peppers, onions, olives, mushrooms.", price: "₹349" },
    { id: 4, image: '/illustration/BBQ Chicken.jpg', name: "Capsicum Pizza", description: "Barbecue sauce, mozzarella, grilled chicken, red onion, cilantro.", price: "₹459" },
    { id: 5, image: '/illustration/four-cheese.jpg', name: "Cheese Pizza", description: "Mozzarella, parmesan, gorgonzola, ricotta, garlic oil.", price: "₹499" },
    { id: 6, image: '/illustration/Spicy Paneer.jpg', name: "Paneer Pizza", description: "Tomato, paneer tikka, jalapeños, red chilli flakes.", price: "₹429" }
];

const Menu = () => {
    return (
        <main className="container">
            <h1 className="text-center my-4">Our Menu</h1>

            <div className="row g-4 mb-5">
                {pizzas.map((p) => (
                    <div key={p.id} className="col-12 col-sm-6 col-lg-4">
                        <div className="card h-100 shadow-sm">
                            {p.image && <img src={p.image} className="card-img-top" alt={p.name} style={{objectFit: 'cover', height: 180}} />}
                            <div className="card-body">
                                <h5 className="card-title">{p.name}</h5>
                                <p className="card-text text-muted">{p.description}</p>
                            </div>
                            <div className="card-footer bg-white border-0 d-flex justify-content-between align-items-center">
                                <strong className="text-primary">{p.price}</strong>
                                <button className="btn btn-sm btn-outline-primary">Order</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Menu;