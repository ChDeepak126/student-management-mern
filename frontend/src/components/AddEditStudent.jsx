import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API = "http://localhost:3000/api/v1/students";
const FIELDS = ["name", "rollNo", "course", "age"];
const empty = Object.fromEntries(FIELDS.map(f => [f, ""]));

export default function AddEditStudent() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState(empty);

    useEffect(() => {
        if (id) {
            const load = async () => {
                const res = await fetch(`${API}/${id}`);
                const data = await res.json();

                setForm(Object.fromEntries(FIELDS.map(f => [f, data.data[f]])));
            };

            load();
        }
    }, [id]);

    const change = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async e => {
        e.preventDefault();

        await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        navigate("/");
    };

    return (
        <div className="app">
            <h2>{id ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={submit}>
                {FIELDS.map(f => (
                    <input
                        key={f}
                        name={f}
                        placeholder={f}
                        value={form[f]}
                        onChange={change}
                        required
                    />
                ))}

                <button>{id ? "Update" : "Add"}</button>

                <button type="button" onClick={() => navigate("/")}>
                    Cancel
                </button>
            </form>
        </div>
    );
}
