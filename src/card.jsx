import { FaTrash, FaEdit } from "react-icons/fa";
import Button from "./button";

export default function Card({ user, onDelete, onEdit }) {
  if (!user) return null;

  return (
    <article className="card">
      <div className="card__title">
        {user.firstName} {user.lastName}
      </div>

      <div className="card__row">
        <span className="muted">نسبت:</span> {user.relation}
      </div>

      <div className="card__row">
        <span className="muted">ایمیل:</span> {user.email}
      </div>

      <div className="card__actions">
        <Button variant="danger" onClick={() => onDelete(user)}>
          <FaTrash /> حذف
        </Button>

        <Button variant="primary" onClick={() => onEdit(user)}>
          <FaEdit /> ویرایش
        </Button>
      </div>
    </article>
  );
}
