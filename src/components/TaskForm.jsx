import { useState } from "react";
import styles from "./TaskForm.module.css";

function validate(values) {
  const errors = {};
  if (!values.title.trim()) {
    errors.title = "Title is required";
  }
  if (!values.dueDate) {
    errors.dueDate = "Due date is required";
  }
  return errors;
}

function TaskForm({ submitLabel = "Save", onSubmit, initialValues, onCancel }) {
  const [values, setValues] = useState({
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    dueDate: initialValues?.dueDate || "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = {
      ...values,
      [name]: value,
    };
    setValues(nextValues);
    setErrors(validate(nextValues));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((previousTouched) => ({
      ...previousTouched,
      [name]: true,
    }));
    setErrors(validate(values));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextTouched = {
      title: true,
      description: true,
      dueDate: true,
    };
    setTouched(nextTouched);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    onSubmit(values);
    if (!initialValues) {
      setValues({ title: "", description: "", dueDate: "" });
      setErrors({});
      setTouched({});
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.title && errors.title && (
          <p className={styles.error}>{errors.title}</p>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.description && errors.description && (
          <p className={styles.error}>{errors.description}</p>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="dueDate">Due date</label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={values.dueDate}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.dueDate && errors.dueDate && (
          <p className={styles.error}>{errors.dueDate}</p>
        )}
      </div>
      <div className={styles.actions}>
        <button type="submit">{submitLabel}</button>
        {onCancel && <button type="button">Cancel</button>}
      </div>
    </form>
  );
}

export default TaskForm;
