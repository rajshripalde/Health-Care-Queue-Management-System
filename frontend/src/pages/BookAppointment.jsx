import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function BookAppointment() {

    const location = useLocation();

    const navigate = useNavigate();

    const selectedDate = location.state?.date;

    const [formData, setFormData] = useState({
        patientName: "",
        email: "",
        phone: "",
        doctor: "",
        time: "",
        reason: "",
    });

    // DOCTOR SLOT LIST

    const doctorSlots = {

        "Dr. Amit Patil": [
            "10:00 AM",
            "11:00 AM",
            "12:00 PM",
        ],

        "Dr. Sneha Kulkarni": [
            "2:00 PM",
            "3:00 PM",
            "4:00 PM",
        ],

        "Dr. Rahul Sharma": [
            "9:00 AM",
            "10:30 AM",
            "1:00 PM",
        ],

        "Dr. Priya Desai": [
            "11:00 AM",
            "1:00 PM",
            "5:00 PM",
        ],
    };

    // HANDLE INPUT

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // SUBMIT FORM

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:5000/api/appointments",
                {
                    ...formData,
                    date: selectedDate,
                }
            );

            alert("Appointment Booked Successfully");

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Booking Failed");
        }
    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white p-8 rounded-lg shadow-lg w-[450px]">

                <h1 className="text-3xl font-bold mb-5 text-center">
                    Book Appointment
                </h1>

                <p className="text-center mb-5">
                    Selected Date: {selectedDate}
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    {/* PATIENT NAME */}

                    <input
                        type="text"
                        name="patientName"
                        placeholder="Patient Name"
                        className="w-full border p-2 rounded"
                        onChange={handleChange}
                        required
                    />

                    {/* EMAIL */}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full border p-2 rounded"
                        onChange={handleChange}
                        required
                    />

                    {/* PHONE */}

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        className="w-full border p-2 rounded"
                        onChange={handleChange}
                        required
                    />

                    {/* DOCTOR LIST */}

                    <select
                        name="doctor"
                        value={formData.doctor}
                        className="w-full border p-2 rounded"
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Doctor
                        </option>

                        <option value="Dr. Amit Patil">
                            Dr. Amit Patil - Cardiologist
                        </option>

                        <option value="Dr. Sneha Kulkarni">
                            Dr. Sneha Kulkarni - Dentist
                        </option>

                        <option value="Dr. Rahul Sharma">
                            Dr. Rahul Sharma - Neurologist
                        </option>

                        <option value="Dr. Priya Desai">
                            Dr. Priya Desai - Pediatrician
                        </option>

                    </select>

                    {/* SLOT LIST */}

                    <select
                        name="time"
                        className="w-full border p-2 rounded"
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Time Slot
                        </option>

                        {formData.doctor &&
                            doctorSlots[formData.doctor]?.map(
                                (slot, index) => (

                                    <option
                                        key={index}
                                        value={slot}
                                    >
                                        {slot}
                                    </option>

                                )
                            )}

                    </select>

                    {/* REASON */}

                    <textarea
                        name="reason"
                        placeholder="Reason"
                        className="w-full border p-2 rounded"
                        onChange={handleChange}
                    />

                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 text-white w-full py-2 rounded"
                    >
                        Book Appointment
                    </button>

                </form>

            </div>

        </div>
    );
}