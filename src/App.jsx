import React from "react";
import StuCard from "./StuCard";

function App() {
    const students = ["Sara", "Talia", "Saly"];

    return (
        <div style={{ width: "500px" }}>
            <div
                id="studentCarousel"
                className="carousel slide"
                data-bs-interval="false"
            >
                <div className="carousel-inner">

                    {students.map((student, index) => (
                        <div
                            key={index}
                            className={`carousel-item ${index === 0 ? "active" : ""}`}
                        >
                            <div className="d-flex justify-content-center">
                                <StuCard name={student} />
                            </div>
                        </div>
                    ))}

                </div>


                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#studentCarousel"
                    data-bs-slide="prev"
                >
                    <span style={{ fontSize: "30px", color: "black" }}>←</span>
                </button>


                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#studentCarousel"
                    data-bs-slide="next"
                >
                    <span style={{ fontSize: "30px", color: "black" }}>→</span>
                </button>

            </div>
        </div>
    );
}

export default App;