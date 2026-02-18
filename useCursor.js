import { useEffect } from "react";

export const useCursor = (mode = "normal") => {
    useEffect(() => {
        const body = document.body;

        // Remove all cursor classes
        body.classList.remove("cursor-normal", "cursor-checkout", "cursor-lightning");

        // Add the appropriate cursor class
        if (mode === "checkout") {
            body.classList.add("cursor-checkout");
        } else if (mode === "lightning") {
            body.classList.add("cursor-lightning");
        } else {
            body.classList.add("cursor-normal");
        }

        return () => {
            body.classList.remove("cursor-normal", "cursor-checkout", "cursor-lightning");
        };
    }, [mode]);
};
