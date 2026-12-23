
import { useFormik } from "formik";
import * as Yup from "yup";

export default function CommentsForm({ addNewComment }) {

    const formik = useFormik({
        initialValues: {
            userName: "",
            remark: "",
            rating: 5
        },

        validationSchema: Yup.object({
            userName: Yup.string()
                .trim()
                .required("Username is required"),

            remark: Yup.string()
                .trim()
                .required("Remark is required"),

            rating: Yup.number()
                .required("Rating is required")
                .min(1, "Minimum rating is 1")
                .max(5, "Maximum rating is 5")
        }),

        onSubmit: (values, { resetForm }) => {
            addNewComment(values);
            resetForm();
        }
    });

    return (
        <div>
            <h4>Give a Comment</h4>

            <form onSubmit={formik.handleSubmit}>

                <label htmlFor="userName">Username</label>
                <br />
                <input
                    type="text"
                    id="userName"
                    name="userName"
                    value={formik.values.userName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />

                {formik.touched.userName && formik.errors.userName && (
                    <p>{formik.errors.userName}</p>
                )}

                <br /><br />

                <label htmlFor="remark">Remark</label>
                <br />
                <textarea
                    id="remark"
                    name="remark"
                    value={formik.values.remark}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />

                {formik.touched.remark && formik.errors.remark && (
                    <p>{formik.errors.remark}</p>
                )}

                <br /><br />

                <label htmlFor="rating">Rating (1-5)</label>
                <br />
                <input
                    type="number"
                    id="rating"
                    name="rating"
                    value={formik.values.rating}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />

                {formik.touched.rating && formik.errors.rating && (
                    <p>{formik.errors.rating}</p>
                )}

                <br /><br />

                <button type="submit">Add Comment</button>

            </form>
        </div>
    );
}
