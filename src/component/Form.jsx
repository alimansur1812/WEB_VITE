import { useState } from "react";

function Form() {
    const [name, setName] = useState("");

return (
<form>
    <label>
        Name:
        <input type="text" name="name" />
    </label>
    <input type="submit" value="Submit" />
</form>
);

}

export default Form;


