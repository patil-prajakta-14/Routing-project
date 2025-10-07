import React from "react";

const Contact = () => {
    return (
        <main className="container">
            <h1 className="my-4 r text-center">Contact Us</h1>

            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <div className="list-group">
                        <div className="list-group-item">
                            <h5 className="mb-1">Mobile</h5>
                            <p className="mb-0"><a href="tel:+911234567890">+91 12345 67890</a></p>
                        </div>

                        <div className="list-group-item">
                            <h5 className="mb-1">Email</h5>
                            <p className="mb-0"><a href="mailto:info@pizzon.example">info@pizzon.example</a></p>
                        </div>

                        <div className="list-group-item">
                            <h5 className="mb-1">Address</h5>
                            <p className="mb-0">123 Pizza Street, Flavor Town, 560001</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Contact;