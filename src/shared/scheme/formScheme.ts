import * as yup from "yup";

export const formScheme = yup.object({
    name: yup
        .string()
        .required("Name is required"),
    age: yup
        .number()
        .typeError("Age should be a number")
        .positive("Age should be a positive")
        .min(18, "Age should be greater than 18")
        .max(50, "Age should be less than 50")
        .required("Age is required"),
    email: yup
        .string()
        .email("Invalid email format!!!")
        .required("Email is required"),
    city: yup
        .string()
        .required("City is required"),
    country: yup
        .string()
        .required("Country is required"),
    phone: yup
        .string()
        .matches(/^\+?\d+$/, "Phone should contain only digits")
        .min(9 )
        .max(15)
        .required("Phone should be a number"),
    gender: yup
        .mixed<"Male" | "Female">()
        .oneOf(["Male", "Female"], "Gender must be Male or Female")
        .required("Gender is required"),
    role: yup
        .string()
        .oneOf(["Frontend Dev", "Backend Dev", "Mobile Dev", "Fullstack Dev"], "Invalid role")
        .required("Role is required"),
    status: yup
        .mixed<"Active" | "Inactive" | "On_leave">()
        .oneOf(["Active", "Inactive", "On_leave"], "Status should be Active,Inactive or On_leave")
        .required("Status is required"),
    level: yup
        .string()
        .required("Level is required"),
    experience: yup
        .number()
        .positive("Integer should be a positive")
        .min(2,"Experience should be more than 3")
        .required("Experience is required"),
})