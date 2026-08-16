import { useContext, useState } from "react";
import styles from "./toDoList.module.scss";
import { ThemeContext } from "../Context/ThemeContext";



// callback (прости господи) это функция, мы передаем внутрь функции, чтобы потом вызвать ее... внутри
// prompt - фссинхронный, поэтому идем на ухищрения
function customPrompt(callback, oldText = '') {
    const promptDisplay = document.getElementById("promptDisplay");
    const input = document.getElementById("promptInput");
    const cancelBtn = document.getElementById("cancelBtn");
    const applyBtn = document.getElementById("applyBtn");

    promptDisplay.style.display = 'block';
    input.value = oldText;
    input.focus();

    cancelBtn.onclick = () => {
        promptDisplay.style.display = 'none';
        callback(null);
    }

    applyBtn.onclick = () => {
        promptDisplay.style.display = 'none';
        callback(input.value);
    }
}

function ToDoList() {
    const [focus, setFocus] = useState(false); // оформление фильтра. Хе-хе

    const [notes, setNotes] = useState([
        { id: 1, text: "NOTE #1", isComplete: false },
        { id: 2, text: "NOTE #2", isComplete: true },
        { id: 3, text: "NOTE #3", isComplete: false }
    ]);

    const toggleNote = (id) => {
        setNotes(prev => prev.map(note =>
            note.id === id ? { ...note, isComplete: !note.isComplete } : note))
    }

    const [completedTag, setCompletedTag] = useState("all");
    const completedNotes = completedTag === "all" ? notes : notes.filter(note => String(note.isComplete) === completedTag);

    const [searchTag, setSearchTag] = useState("")
    const searchNotes = searchTag === "" ? completedNotes : completedNotes.filter(note => note.text.toLowerCase().includes(searchTag))

    const {darkMode, toggleTheme} = useContext(ThemeContext);

    return (
        <>
            <div className={styles.main}>
                <h2 className={styles.title}>TODO LIST</h2>
                <div className={styles.filterNote}>
                    <div className={styles['search-box']}>
                        {focus && <span className={styles.prefix}>Note</span>}
                        <input
                            type="text"
                            placeholder="Search note..."
                            onChange={(e) => setSearchTag(e.target.value)}
                            onFocus={() => setFocus(true)}
                            onBlur={() => setFocus(false)}
                        />
                        <img
                            src="6_t/loupe.svg"
                            alt="loupe"
                            width={21} height={21}
                            style={{ "cursor": "pointer" }} />
                    </div>
                    <select value={completedTag} onChange={(e) => setCompletedTag(e.target.value)} className={styles.filter} >
                        <option value="all">All</option>
                        <option value="true">Complete</option>
                        <option value="false">Incomplete</option>
                    </select>
                    <button className={`${styles.theme} ${darkMode ? styles.dark : styles.light} `} 
                    onClick={() => toggleTheme()}></button>
                </div>
                <ul className={styles.notes}>
                    {searchNotes.length === 0
                        &&
                        <div className={styles.emptyPic}>
                            <img 
                            src={darkMode ? "6_t/detective-night.png" : "6_t/detective.png"} alt="detective" 
                            width={221} height={174}/>
                            <h4>Empty...</h4>
                        </div>}
                    {searchNotes.map((note, index) => (
                        <li key={note.id} className={styles.note}>
                            <div className={styles['note-block']}>
                                <label className={styles.todo}>
                                    <input
                                        type="checkbox"
                                        checked={note.isComplete}
                                        onChange={() => toggleNote(note.id)}
                                    />
                                    <span className={styles.checkbox}></span>

                                    <p className={styles.text}>{note.text}</p>
                                </label>
                                <div className={styles.buttons}>
                                    <button
                                        className={styles.edit}
                                        onClick={() => customPrompt((value) => {
                                            if (value && value.trim() !== "") {
                                                setNotes(prev => prev.map(item => item.id === note.id ? { ...item, text: value } : item));
                                            }
                                        }, note.text)}></button>

                                    <button
                                        className={styles.delete}
                                        onClick={() => setNotes((prevNotes) => prevNotes.filter(item => item.id !== note.id))}></button>
                                </div>
                            </div>
                            {(!(searchNotes.length - 1 === index)) && <hr className={styles.hr} />}
                        </li>
                    ))}
                </ul>

                <button
                    className={styles['btn-create']}
                    onClick={() => customPrompt((value) => {
                        if (value && value.trim() !== "") {
                            const newNote = {
                                id: Date.now(),
                                text: value,
                                isComplete: false
                            };

                            setNotes(prev => [...prev, newNote]);
                        }
                    })}></button>

                <div className={styles['create-display']} id="promptDisplay">
                    <div className={styles['create-window']}>
                        <h3>New Note</h3>
                        <input
                            type="text"
                            placeholder="Input your note..."
                            id="promptInput"
                        />
                        <div className={styles['create-buttons']}>
                            <button className={styles['create-btn__cancel']} id="cancelBtn">Cancel</button>
                            <button className={styles['create-btn__apply']} id="applyBtn">Apply</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ToDoList;