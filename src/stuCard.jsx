import React, { useState } from "react";
import Counter from "./Counter";

function StuCard({ name }) {
    const [count, setCount] = useState(0);

    return (
        <div
            style={{
                width: "400px",
                height: "260px",
                border: "4px solid black",
                borderRadius: "20px",
                backgroundColor: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >

            <div className="text-center">
                <h3 className="fw-bold">{name}</h3>

                <Counter
                    count={count}
                    onIncrement={() => setCount(count + 1)}
                    onReset={() => setCount(0)}
                />
            </div>
        </div>
    );
}

export default StuCard;