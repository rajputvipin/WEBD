function printHello(event){
    console.log("Hello");
    console.log(event);
}
function printBye(){
    console.log("Bye");
}
function handleDblClick(){
    console.log("Hey!!");
}

export default function Button(){
    return (
        <div>
            <button onClick={printHello}>Click me!</button>
            <p onMouseOver={printBye}>This is para</p>
            <button onDoubleClick={handleDblClick}>double click me!</button>
        </div>
    );
}