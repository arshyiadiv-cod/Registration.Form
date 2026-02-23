import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Card from "./card";
import Form from "./form";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  relation: "",
  email: "",
};

function validate(form) {
  const errors = {};

  if (!form.firstName.trim()) errors.firstName = "نام اجباری است.";
  if (!form.lastName.trim()) errors.lastName = "نام خانوادگی اجباری است.";
  if (!form.relation.trim()) errors.relation = "نسبت اجباری است.";

  if (!form.email.trim()) errors.email = "ایمیل اجباری است.";
  else if (!/^\S+@\S+\.\S+$/.test(form.email))
    errors.email = "فرمت ایمیل صحیح نیست.";

  return errors;
}

function ConfirmModal({ title, message, onCancel, onConfirm }) {
  return (
    <div className="modalOverlay" onMouseDown={onCancel}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal__header">{title}</div>
        <div className="modal__body">{message}</div>
        <div className="modal__actions">
          <button className="btn" onClick={onCancel}>
            انصراف
          </button>
          <button className="btn btn--danger" onClick={onConfirm}>
            حذف شود
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const [editingId, setEditingId] = useState(null);
  const isEditing = useMemo(() => editingId !== null, [editingId]);

  const [relationSuggestions, setRelationSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const [deleteState, setDeleteState] = useState({
    open: false,
    userId: null,
    userName: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSuggestions() {
      try {
        setLoadingSuggestions(true);

        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        const data = await res.json();

        const suggestions = data.slice(0, 6).map((u) => u.username);
        setRelationSuggestions(suggestions);
      } catch (err) {
        // ignore
      } finally {
        setLoadingSuggestions(false);
      }
    }

    fetchSuggestions();
    return () => controller.abort();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => {
      if (!prev[name]) return prev;
      return { ...prev, [name]: "" };
    });
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (isEditing) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingId ? { ...u, ...form } : u))
      );
    } else {
      const newUser = {
        id: Date.now(),
        ...form,
      };
      setUsers((prev) => [newUser, ...prev]);
    }

    resetForm();
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setForm({
      firstName: user.firstName,
      lastName: user.lastName,
      relation: user.relation,
      email: user.email,
    });
    setErrors({});
  };

  const askDelete = (user) => {
    setDeleteState({
      open: true,
      userId: user.id,
      userName: `${user.firstName} ${user.lastName}`.trim(),
    });
  };

  const cancelDelete = () =>
    setDeleteState({ open: false, userId: null, userName: "" });

  const confirmDelete = () => {
    setUsers((prev) => prev.filter((u) => u.id !== deleteState.userId));
    if (editingId === deleteState.userId) resetForm();
    cancelDelete();
  };

  return (
    <div className="app" dir="rtl">
      <div className="container">
        <div className="grid">
          <section className="panel panel--list">
            <div className="panel__header">
              <h2>لیست کاربران</h2>
              <span className="badge">{users.length}</span>
            </div>

            {users.length === 0 ? (
              <div className="hint">هنوز کاربری اضافه نشده است.</div>
            ) : (
              <div className="cards">
                {users.map((u) => (
                  <Card key={u.id} user={u} onDelete={askDelete} onEdit={startEdit} />
                ))}
              </div>
            )}
          </section>

          <Form
            form={form}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isEditing={isEditing}
            onCancelEdit={resetForm}
            relationSuggestions={relationSuggestions}
            loadingSuggestions={loadingSuggestions}
          />
        </div>
      </div>

      {deleteState.open && (
        <ConfirmModal
          title="تأیید حذف"
          message={`آیا از حذف کاربر «${deleteState.userName}» مطمئن هستید؟`}
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
