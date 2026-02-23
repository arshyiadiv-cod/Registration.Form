import { FaUserPlus, FaSave, FaTimes } from "react-icons/fa";
import Button from "./button";

export default function Form({
  form,
  errors,
  onChange,
  onSubmit,
  isEditing,
  onCancelEdit,
  relationSuggestions,
  loadingSuggestions,
}) {
  return (
    <section className="panel panel--form">
      <div className="panel__header">
        <h2>{isEditing ? "ویرایش کاربر" : "افزودن کاربر"}</h2>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <div className="field">
          <label>نام</label>
          <input
            name="firstName"
            value={form.firstName}
            onChange={onChange}
            placeholder="نام"
          />
          {errors.firstName && (
            <div className="field__error">{errors.firstName}</div>
          )}
        </div>

        <div className="field">
          <label>نام خانوادگی</label>
          <input
            name="lastName"
            value={form.lastName}
            onChange={onChange}
            placeholder="نام خانوادگی"
          />
          {errors.lastName && (
            <div className="field__error">{errors.lastName}</div>
          )}
        </div>


        <div className="field">
          <label>نسبت</label>
          <input
            name="relation"
            value={form.relation}
            onChange={onChange}
            placeholder="نسبت"
            list="relation-suggestions"
          />

          <datalist id="relation-suggestions">
            {relationSuggestions.map((x) => (
              <option key={x} value={x} />
            ))}
          </datalist>

          {loadingSuggestions && (
            <div className="hint" style={{ marginTop: 8 }}>
              در حال دریافت پیشنهاد نسبت‌ها...
            </div>
          )}

          {errors.relation && (
            <div className="field__error">{errors.relation}</div>
          )}
        </div>

        <div className="field">
          <label>ایمیل</label>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="ایمیل"
          />
          {errors.email && (
            <div className="field__error">{errors.email}</div>
          )}
        </div>

        <div className="form__actions">
          <Button variant="success" type="submit">
            {isEditing ? (
              <>
                <FaSave /> ذخیره تغییرات
              </>
            ) : (
              <>
                <FaUserPlus /> افزودن کاربر
              </>
            )}
          </Button>

          {isEditing && (
            <Button type="button" onClick={onCancelEdit}>
              <FaTimes /> لغو ویرایش
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
