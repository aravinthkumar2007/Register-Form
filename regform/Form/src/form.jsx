
import React, { useState } from "react";

function Form() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        city: "",
        state: ""
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form Data:", formData);

        alert("Form submitted successfully!");

        // Clear form
        setFormData({
            name: "",
            email: "",
            password: "",
            address: "",
            city: "",
            state: ""
        });
    };

    return (
        <>
            <form className="row g-2" onSubmit={handleSubmit}>

                <div className="col-md-6">
                    <label htmlFor="inputName" className="form-label">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        id="inputName"
                        placeholder="Enter your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6">
                    <label htmlFor="inputEmail" className="form-label">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        id="inputEmail"
                        placeholder="Enter your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-12">
                    <label htmlFor="inputPassword" className="form-label">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        id="inputPassword"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-12">
                    <label htmlFor="inputAddress" className="form-label">Address</label>
                    <input
                        type="text"
                        name="address"
                        className="form-control"
                        id="inputAddress"
                        placeholder="Enter your Address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6">
                    <label htmlFor="inputCity" className="form-label">City</label>
                    <input
                        type="text"
                        name="city"
                        className="form-control"
                        id="inputCity"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-4">
                    <label htmlFor="inputState" className="form-label">State</label>
                    <select
                        id="inputState"
                        name="state"
                        className="form-control"
                        value={formData.state}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select State</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="col-12">
                    <button type="submit" className="btn-solid theme-primary">
                        Sign in
                    </button>
                </div>

            </form>
        </>
    );
}

export default Form;
