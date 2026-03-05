import React from "react";

function Counter({ count, onIncrement, onReset }) {
    return (
        <div className="text-center mt-3">
            <h4 className="fw-bold">Counter : {count}</h4>

            <button
                className="btn m-2"
                style={{ backgroundColor: "black", color: "white" }}
                onClick={onIncrement}
            >
                Count
            </button>

            <button
                className="btn m-2"
                style={{ backgroundColor: "black", color: "white" }}
                onClick={onReset}
            >
                Reset
            </button>
        </div>
    );
}

export default Counter;