import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterslice";

export function Counter() {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch();

    return (
        <div>
            <div>
                <div>{count}</div>
                <button
                    onClick={() => dispatch(increment())}
                >Increment
                </button>
                <button
                    onClick={() => dispatch(decrement())}
                >Decrement
                </button>
            </div>

        </div>
    )
}
