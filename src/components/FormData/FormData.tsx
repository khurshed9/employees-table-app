import type {IEmployee} from "../../shared/types/IEmployee.ts";
import axios from "axios";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import "./FormData.css"
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import {formScheme} from "../../shared/scheme/formScheme.ts";
import {useState} from "react";


export const FormData = ({onClose}:any) => {

    const queryClient = useQueryClient();
    const [serverError, setServerError] = useState<string | null>(null);


    const {
        register,
        reset,
        handleSubmit,
        formState: {errors}}
        = useForm({
        resolver: yupResolver(formScheme)
    });

    const addEmployee = async (newEmployee: IEmployee): Promise<IEmployee> => {
        const res = await axios.post("http://localhost:5000/employees", newEmployee);
        console.log(res.data);
        return res.data;
    }

    const mutation = useMutation({
        mutationFn: addEmployee,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            reset();
        },
        onError: (error: any) => {
            setServerError(
                error?.response?.data?.message ||
                "Server error. Please try again later."
            );
        },
    });

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h1>Employee</h1>
                <button className="exit" onClick={() => onClose()}>×</button>
                <form className="wrap-form" onSubmit={handleSubmit(data => mutation.mutate(data))}>
                    <div className="form-group">
                        <label>Name: </label>
                        <input type="text" {...register("name")} />
                        <p>{errors.name?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Age: </label>
                        <input type="number" {...register("age")} />
                        <p>{errors.age?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Email: </label>
                        <input type="email" {...register("email")} />
                        <p>{errors.email?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>City: </label>
                        <input type="text" {...register("city")} />
                        <p>{errors.city?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Country: </label>
                        <input type="text" {...register("country")} />
                        <p>{errors.country?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Phone: </label>
                        <input type="text" {...register("phone")} />
                        <p>{errors.phone?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Gender: </label>
                        <input type="text" {...register("gender")} />
                        <p>{errors.gender?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Role: </label>
                        <select {...register("role")}>
                            <option value="Default"></option>
                            <option value="Frontend Dev">Frontend Dev</option>
                            <option value="Backend Dev">Backend Dev</option>
                            <option value="Mobile Dev">Mobile Dev</option>
                            <option value="Fullstack Dev">Fullstack Dev</option>
                        </select>
                        <p>{errors.role?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Level</label>
                        <input type="text" {...register("level")} />
                        <p>{errors.level?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Status: </label>
                        <select {...register("status")}>
                            <option value="Default"></option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="On_leave">On_leave</option>
                        </select>
                        <p>{errors.status?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Experience: </label>
                        <input type="number" {...register("experience")} />
                        <p>{errors.experience?.message}</p>
                    </div>

                    <button type="submit" className="send">Add Employee</button>
                    {mutation.isSuccess ?
                        <p style={{color: "black", fontSize: "17px"}}>
                            Employee added!
                        </p> :
                        <p style={{ color: "red", marginTop: "10px" }}>
                            {serverError}
                        </p>
                    }
                </form>
            </div>
        </div>
    )
}