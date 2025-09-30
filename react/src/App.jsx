import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import './App.css';

const API_URL = import.meta.env.VITE_API_URL;

const schema = yup.object({
    dni: yup.string().required("DNI is required"),
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    birthDate: yup.date().required("Birth date is required"),
    gender: yup.string().oneOf(["male", "female"]).required("Gender is required"),
    city: yup.string().required("City is required")
}).required();

function App() {
    //const { register, handleSubmit, formState: { errors } } = useForm({
    //  resolver: yupResolver(schema)
    //});
    const {register, handleSubmit, formState: {errors}, reset} = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        try {
            const res = await axios.post(`${API_URL}/users`, data);
            alert("User created successfully!");
            console.log(res.data);
            reset();
        } catch (err) {
            console.error(err);
            alert("Error creating user");
        }
    };

    return (
        <div className="container">
            <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
                <h1 className="form-title">Register User</h1>

                <div className="form-group">
                    <label>DNI</label>
                    <input {...register("dni")} />
                    <p className="error">{errors.dni?.message}</p>
                </div>

                <div className="form-group">
                    <label>First Name</label>
                    <input {...register("firstName")} />
                    <p className="error">{errors.firstName?.message}</p>
                </div>

                <div className="form-group">
                    <label>Last Name</label>
                    <input {...register("lastName")} />
                    <p className="error">{errors.lastName?.message}</p>
                </div>

                <div className="form-group">
                    <label>Birth Date</label>
                    <input type="date" {...register("birthDate")} />
                    <p className="error">{errors.birthDate?.message}</p>
                </div>

                <div className="form-group">
                    <label>Gender</label>
                    <div className="radio-group">
                        <label>
                            <input type="radio" value="male" {...register("gender")} /> Male
                        </label>
                        <label>
                            <input type="radio" value="female" {...register("gender")} /> Female
                        </label>
                    </div>
                    <p className="error">{errors.gender?.message}</p>
                </div>

                <div className="form-group">
                    <label>City</label>
                    <select {...register("city")}>
                        <option value="">Select city</option>
                        <option value="Quito">Quito</option>
                        <option value="Guayaquil">Guayaquil</option>
                        <option value="Cuenca">Cuenca</option>
                    </select>
                    <p className="error">{errors.city?.message}</p>
                </div>

                <button type="submit" className="submit-btn">Submit</button>
            </form>
        </div>
    );
}

export default App;
