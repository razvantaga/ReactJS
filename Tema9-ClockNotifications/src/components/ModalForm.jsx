import { useState } from "react"

export default function ModalForm({ setFormModal, handleEditTask, handleAddTask, isEditing, task }) {
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        title: isEditing ? task.title : "",
        date: isEditing ? task.date : "",
        description: isEditing ? task.description : ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: validateField(name, value)
        }));
    };

    const validateField = (name, value) => {
        const val = String(value || "").trim();

        switch (name) {
            case "title":
                if (!val) return "Titlul este obligatoriu.";
                if (val.trim().length < 3) return "Titlul trebuie sa aiba minim 3 caractere.";
                return "";
            case "date":
                if (!val) return "Data este obligatorie.";
                return "";
            case "description":
                if (!val) return "Descrierea este obligatorie.";
                if (val.trim().length < 20) return "Descrierea trebuie sa aiba minim 20 caractere.";
                return "";

            default:
                return "";
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        Object.keys(formData).forEach(field => {
            const error = validateField(
                field,
                formData[field]
            );

            if (error) {
                newErrors[field] = error;
            }
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            const firstError = Object.keys(newErrors)[0];
            document.getElementById(firstError)?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        if (isEditing) {
            handleEditTask(task, formData);
        } else {
            handleAddTask(formData);
        }

        setFormModal(false);
    }

    return (
        <div className="modal" tabIndex="-1" role="dialog" id="activityModal">
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={() => setFormModal(false)}>
                        <span aria-hidden="true">&times;</span>
                    </button>
                    <h2>{isEditing ? "Edit entry" : "Add entry"}</h2>
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className="activity-inputs">
                            <div className="form-group">
                                <input type="text" name="title" placeholder="Title..." id="name" onChange={handleChange} value={formData.title} />
                                {errors.title && (<div className="error">{errors.title}</div>)}
                            </div>
                            <div className="form-group">
                                <input id="date" type="datetime-local" name="date" placeholder="dd.mm.yyyy" onChange={handleChange} value={formData.date} />
                                {errors.date && (<div className="error">{errors.date}</div>)}
                            </div>
                        </div>
                        <div className="form-group">
                            <textarea name="description" placeholder="Description..." id="description" onChange={handleChange} value={formData.description}></textarea>
                            {errors.description && (<div className="error">{errors.description}</div>)}
                        </div>
                        <button type="submit" id="submitBtn">{isEditing ? "Edit" : "Add"}</button>
                    </form>
                </div>
            </div>
        </div>
    );
}