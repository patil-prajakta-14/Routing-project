import React, { useState } from "react";

const initialState = {
    name: "",
    email: "",
    partySize: 2,
    date: "",
};

const Reservation = () => {
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required";
        if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email is required";
        if (!form.date) e.date = "Date is required";
        if (!form.partySize || form.partySize < 1) e.partySize = "Please select number of persons";
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((s) => ({ ...s, [name]: value }));
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length === 0) {
            setSubmitted(true);
            setTimeout(() => setForm(initialState), 600);
        }
    };

    return (
        <main className="container">
            <h1 className="my-4 text-center">Online Reservation</h1>

            {submitted && (
                <div className="alert alert-success" role="alert">
                    Reservation request submitted. We'll contact you to confirm.
                </div>
            )}

                    <form onSubmit={handleSubmit} noValidate>
                        <div className="row justify-content-center">
                            <div className="col-12 col-md-8 col-lg-6">
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input name="name" value={form.name} onChange={handleChange} className={`form-control ${errors.name ? 'is-invalid' : ''}`} />
                                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input name="email" value={form.email} onChange={handleChange} className={`form-control ${errors.email ? 'is-invalid' : ''}`} />
                                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Date</label>
                                    <input type="date" name="date" value={form.date} onChange={handleChange} className={`form-control ${errors.date ? 'is-invalid' : ''}`} />
                                    {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">No. of Persons</label>
                                    <select name="partySize" value={form.partySize} onChange={handleChange} className={`form-select ${errors.partySize ? 'is-invalid' : ''}`}>
                                        {[1,2,3,4,5,6,8,10].map(n => <option key={n} value={n}>{n}</option>)}
                                    </select>
                                    {errors.partySize && <div className="invalid-feedback">{errors.partySize}</div>}
                                </div>

                                <div className="d-flex justify-content-center">
                                    <button className="btn btn-primary" type="submit">Book Now</button>
                                </div>
                            </div>
                        </div>
                    </form>
        </main>
    );
};

export default Reservation;