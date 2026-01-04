function handleFormSubmit(){
    event.preventDefault();
    console.log("Form was submitted");
}

export default function Form(){
    return (<form>
        <input placeholder="write Something"/>
        <button onClick={handleFormSubmit}>Submit</button>
    </form>)
}