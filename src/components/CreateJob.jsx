import { useState } from "react";
import formatPlate from "../utils/formatPlate";

function CreateJob({ handleCreateJob }) {
    const [numberPlate, setNumberPlate] = useState("");

    //TODO
    function createJobButton() {
        if (numberPlate === "") {
            console.log("Please Enter Number Plate")
            return false;
        }
        console.log(`Add: ${numberPlate}`);
        return true;
    }

    return (
        <div>
            <input
                type="text"
                id="create-job-number-plate"
                value={numberPlate}
                onChange={(e) => setNumberPlate(formatPlate(e.target.value.toUpperCase()))}
            />
            <button
                onClick={createJobButton}
            >Create Job</button>
        </div>
    )
}

export default CreateJob;