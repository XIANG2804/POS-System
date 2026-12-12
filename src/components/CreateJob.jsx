import { useState } from "react";
import formatPlate from "../utils/formatPlate";

function CreateJob({ handleCreateJob }) {   // 从 Props 左边的名称 handleCreateJob 取出对应的函数
    const [numberPlate, setNumberPlate] = useState("");

    function createJobButton() {
        if (numberPlate === "") {
            console.log("Please Enter Number Plate")
            return false;
        }
        console.log(`Add: ${numberPlate}`);
        handleCreateJob(numberPlate);   // 调用 App 传进来的 handleCreateJob，并把 numberPlate 传给它
        return true;
    }

    return (
        <div>
            <input
                type="text"
                id="create-job-number-plate"
                value={numberPlate}     //useState的numberPlate
                onChange={(e) => setNumberPlate(formatPlate(e.target.value.toUpperCase()))}
            />
            <button
                onClick={createJobButton} //执行createJobButton
            >Create Job</button>
        </div>
    )
}

export default CreateJob;