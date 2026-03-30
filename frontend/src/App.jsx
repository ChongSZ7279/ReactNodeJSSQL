import { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000/api/employees";

const initialForm = {
  name: "",
  email: "",
  position: "",
  salary: "",
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadEmployees = async () => {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch(API_BASE);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch employees");
      }

      setEmployees(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const payload = {
      ...form,
      salary: Number(form.salary),
    };

    try {
      const response = await fetch(
        editingId ? `${API_BASE}/${editingId}` : API_BASE,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not save employee");
      }

      setMessage(editingId ? "Employee updated." : "Employee added.");
      resetForm();
      loadEmployees();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEdit = (employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      salary: String(employee.salary),
    });
    setEditingId(employee.id);
  };

  const handleDelete = async (id) => {
    const shouldDelete = window.confirm("Delete this employee?");
    if (!shouldDelete) return;

    setMessage("");
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not delete employee");
      }

      setMessage("Employee deleted.");
      loadEmployees();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className="container">
      <h1>Employee Management</h1>

      <form className="card form-grid" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="position"
          placeholder="Position"
          value={form.position}
          onChange={handleChange}
          required
        />
        <input
          name="salary"
          type="number"
          min="0"
          step="0.01"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <div className="actions">
          <button type="submit">{editingId ? "Update" : "Add"} Employee</button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {message && <p className="message">{message}</p>}

      <section className="card">
        <h2>Employees</h2>
        {loading ? (
          <p>Loading...</p>
        ) : employees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.position}</td>
                  <td>${Number(employee.salary).toFixed(2)}</td>
                  <td className="actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => handleDelete(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export default App;
