function Skills() {

    const skills = ["Editor", "Debugger", "Coder Godz"];

    return(
        <div>
            <h2>My Skills (I know {skills.length}) skills</h2>

            <ul>
                <li>{skills[0]}</li>
                <li>{skills[1]}</li>
                <li>{skills[2]}</li>
            </ul>
        </div>
    )
}

export default Skills