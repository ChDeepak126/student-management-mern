import { useNavigate } from "react-router-dom";
import Student from "./Student";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="app">
            <h2>Student Management</h2>

            <button onClick={() => navigate("/add")}>
                Add Student
            </button>

            <Student />
        </div>
    );
}
