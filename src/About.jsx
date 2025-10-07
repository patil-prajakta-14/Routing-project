import React from "react";

const specialties = [
    {
        id: 1,
        name: 'Truffle Margherita',
        image: '/illustration/Margherita-Pizza.webp',
        desc: 'Classic Margherita elevated with truffle oil and shaved parmesan.'
    },
    {
        id: 2,
        name: 'Smoky BBQ Chicken',
        image: '/illustration/BBQ Chicken.jpg',
        desc: 'Smoky barbecue sauce, tender grilled chicken and red onions.'
    },
    {
        id: 3,
        name: 'Paneer Tikka Masala',
        image: '/illustration/Spicy Paneer.jpg',
        desc: 'Paneer tikka with a spicy masala twist, fresh cilantro on top.'
    },
    {
        id: 4,
        name: 'Quattro Formaggi Deluxe',
        image: '/illustration/four-cheese.jpg',
        desc: 'A rich blend of four cheeses finished with garlic oil.'
    }
];

const About = () => {
    return (
        <main className="container">
            <h1 className="my-4 text-center">About Us</h1>
            <p className="fs-5 text-center">Pizzon is dedicated to bringing the finest artisanal pizzas to your table.
            We use fresh ingredients and time-tested recipes to create delicious, memorable meals.</p>

            <section className="my-5">
                <h2 className="mb-4 text-center">Our Speciality</h2>
                <div className="row g-4">
                    {specialties.map(s => (
                        <div key={s.id} className="col-12 col-sm-6 col-lg-3">
                            <div className="card h-100 shadow-sm">
                                <img src={s.image} className="card-img-top" alt={s.name} style={{height:140, objectFit:'cover'}} />
                                <div className="card-body">
                                    <h5 className="card-title">{s.name}</h5>
                                    <p className="card-text text-muted">{s.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default About;