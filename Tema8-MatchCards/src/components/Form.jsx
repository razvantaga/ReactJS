import { useState } from "react";

export default function Form({ setIsOpen, setPlayerData, activateFullScreen }) {
    const [formData, setFormData] = useState({
        name: '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (event) => {
        const { name, value } = event.target;
        const error = validateField(name, value);

        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const validateField = (fieldName, value) => {
        switch (fieldName) {
            case "name":
                if (!value.trim()) return "Numele este obligatoriu.";
                if (!/^[A-Za-zĂÂÎȘȚăâîșț\s-]+$/.test(value)) return "Numele poate conține doar litere, spații și cratimă.";
                return "";
            default:
                return "";
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const error = validateField("name", formData.name);

        if (error) {
            setErrors({ name: error });
            return;
        }
        setErrors({});

        const player = {
            name: formData.name,
            currLevel: 1,
            warnings: 0,
            timeLevels: [],
        };

        localStorage.setItem('player', JSON.stringify(player));
        setPlayerData(player);
        setIsOpen(false);
        activateFullScreen();
    };

    return (
        <form onSubmit={handleSubmit} id="registerForm" >
            <div className="form-group">
                <label htmlFor="name"> </label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Ex: Popescu Ion" />
                {errors.name && (<p className="text-xs font-medium text-red-500 mt-1 flex items-center gap-1"> {errors.name} </p>)}
            </div>

            <button type="submit" > START </button>
        </form>
    );
}
