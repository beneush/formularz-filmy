import { useState } from 'react'
import './App.css'

export default function App() {
    const [title, setTitle] = useState("");
    const [type, setType] = useState("");

    const handleSubmit = () => {
        console.log("{tytuł: " + title + ", kategoria: " + type + "}");
    }

    return (
        <>
            <div>
                <div className='form-group'>
                    <label htmlFor="title">Tytuł filmu</label>
                    <input className='form-control' type="text" id='title' placeholder='Wpisz tytuł' value={title} onInput={e => setTitle((e.target as HTMLInputElement).value)}/>
                </div>
                <div className='form-group'>
                    <label htmlFor="type">Rodzaj:</label>
                    <select className='form-control' id="type" value={type} onChange={e => setType((e.target as HTMLSelectElement).value)}>
                        <option value="">...</option>
                        <option value="1">Komedia</option>
                        <option value="2">Obyczajowy</option>
                        <option value="3">Sensacyjny</option>
                        <option value="4">Horror</option>
                    </select>
                </div>
                <button className='btn btn-primary mt-1' onClick={handleSubmit}>Dodaj</button>
            </div>
        </>
    )
}

