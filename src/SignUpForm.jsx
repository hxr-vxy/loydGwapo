import { useState } from "react"

function SignUp() {

    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [agreed, setAgreed] = useState(false);

    const handleSubmit = () => {
        if(!agreed) return;
    
        console.log({userName, email})
    }

    return(
        <form onSubmit="handleSubmit">
            <input value={userName} onChange={e => setUserName(e.target.value)}/>
            <input value={email} onChange={e => setEmail(e.target.value)}/>
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.value)} />
            <button type="submit">Sign Up</button>

        </form>
    )

}

export default SignUp