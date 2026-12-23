import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api/v1/students";
const FIELDS = ["name", "rollNo", "course", "age"];

export default function Student() {
    const [items, setItems] = useState([]);
    const navigate = useNavigate();

    const load = async () => {
        const res = await fetch(API);
        const data = await res.json();
        setItems(data.data);
    };

    useEffect(() => {
        load();
    }, []);

    const del = async id => {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        load();
    };

    return (
        <table>
            <thead>
                <tr>
                    {FIELDS.map(f => <th key={f}>{f}</th>)}
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {items.map(i => (
                    <tr key={i._id}>
                        {FIELDS.map(f => <td key={f}>{i[f]}</td>)}

                        <td>
                            <button onClick={() => navigate(`/edit/${i._id}`)}>
                                Edit
                            </button>{" "}

                            <button onClick={() => del(i._id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
