import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    createApplication,
    updateApplication,
    getApplicationById
} from "../api/applicationService";

import { getAllCategories } from "../api/categoryService";

import logo from "../image/logo.jpg";

function ApplicationForm() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [form, setForm] = useState({
        name: "",
        description: "",
        version: "",
        categoryId: "",
        ownerUsername: "admin"
    });

    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [originalVersion, setOriginalVersion] = useState("");

    useEffect(() => {
        loadCategories();
        if (id) {
            loadApp();
        }
    }, [id]);

    const loadCategories = async () => {
        try {
            const data = await getAllCategories();
            setCategories(data);
        } catch (err) {
            console.error("Failed to load categories", err);
        }
    };

    const loadApp = async () => {
        try {

            const data = await getApplicationById(id);

            setForm({
                name: data.name,
                description: data.description,
                version: data.version,
                categoryId: data.category?.id,
                ownerUsername: data.ownerName
            });

            setOriginalVersion(data.version);
            setCategoryName(data.category?.name);

        } catch (err) {
            console.error("Failed to load app", err);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (id) {
                await updateApplication(id, form);
            } else {
                await createApplication(form);
            }

            navigate("/admin");

        } catch (err) {
            console.error("Save failed", err);
        }
    };

    // VERSION VALIDATION
    const isVersionValid =
        !id ||
        (form.version &&
            parseFloat(form.version) > parseFloat(originalVersion));

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ minHeight: "80vh" }}
        >

            <div className="card shadow-sm p-4" style={{ width: "450px" }}>

                {/* LOGO */}
                <img
                    src={logo}
                    alt="App Logo"
                    style={{
                        width: "80px",
                        display: "block",
                        margin: "0 auto 15px",
                        borderRadius: "15px"
                    }}
                />

                <h2 className="text-center mb-4 fw-bold">
                    {id ? "Edit Application" : "Create Application"}
                </h2>

                <form onSubmit={handleSubmit}>

                    {/* NAME */}
                    <div className="mb-3">
                        <label className="form-label">App Name</label>
                        <input
                            name="name"
                            className="form-control"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* DESCRIPTION */}
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            name="description"
                            className="form-control"
                            rows="3"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    {/* VERSION */}
                    <div className="mb-3">
                        <label className="form-label">Version</label>
                        <input
                            name="version"
                            className="form-control"
                            value={form.version}
                            onChange={handleChange}
                            required
                        />

                        {id && !isVersionValid && (
                            <small className="text-danger">
                                Version must be greater than {originalVersion}
                            </small>
                        )}
                    </div>

                    {/* CATEGORY */}
                    <div className="mb-3">

                        <label className="form-label">Category</label>

                        {id ? (

                            <input
                                className="form-control"
                                value={categoryName}
                                disabled
                            />

                        ) : (

                            <select
                                name="categoryId"
                                className="form-select"
                                value={form.categoryId}
                                onChange={handleChange}
                                required
                            >

                                <option value="" disabled>
                                    Select Category
                                </option>

                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}

                            </select>

                        )}

                    </div>

                    {/* BUTTONS */}
                    <div className="d-flex gap-2">

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={!isVersionValid}
                        >
                            {id ? "Update App" : "Create App"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline-secondary w-100"
                            onClick={() => navigate("/admin")}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ApplicationForm;