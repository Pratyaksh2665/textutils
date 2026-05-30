import React,{useState} from 'react'


export default function Textform(props) {
    const handleUpClick = ()=>{
        console.log("Uppercase was clicked"+text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to UpperCase!","Success");
   
    }
    const handleDownClick = ()=>{
        console.log("Lowercase was clicked"+text);
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to LowerCase!","Success");
    }

    const handleClearClick = ()=>{
        console.log("Clear text was clicked"+text);
        let newText = '';
        setText(newText);
    }
    const handleCopyClick=async ()=>{
        try {
        console.log("Copy text was clicked"+text);
        await navigator.clipboard.writeText(text);
        alert("Copied to clipboard");
        }
         catch (err) {
            console.error('Failed to copy: ', err);
            alert("Failed to copy text");
        }
    }
    const handleSpeakClick = ()=>{
        console.log("Speak text was clicked"+text);
        let msg = new SpeechSynthesisUtterance();
        msg.text = text;
        window.speechSynthesis.speak(msg);
    }
    const handleSpaceClick = ()=>{
        console.log("Remove extra space was clicked"+text);
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
    }
    const handleOnChange = (event)=>{
        console.log("On change");
        setText(event.target.value);
    }
    const [text , setText] = useState('Enter text here');
    //text = "new text"; // wrong way to change the state
    // setText("new text"); // correct way to change the state
  return (
    <>
        <div className="container" style={{color: props.mode === 'light' ? '#041818' : 'white'}}>
            <h1>{props.heading}</h1>
            <div className="mb-3">
                <label htmlFor="myBox" className="form-label">Example textarea</label>
                <textarea className="form-control" style={{backgroundColor: props.mode === 'light' ? 'white' :'grey', 
                                                            color: props.mode === 'light' ? '#041818' : 'white'}}
                                                            value={text} onChange={handleOnChange} id="myBox" rows="12"></textarea>
            </div> 
            <button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>
            
            <button className="btn btn-primary mx-3" onClick={handleDownClick}>Convert to Lowercase</button>

            <button className="btn btn-primary mx-3" onClick={handleClearClick}>Clear Text</button>

            <button className="btn btn-primary mx-3" onClick={handleCopyClick}>Click to Copy Text</button>

            <button className="btn btn-primary mx-3" onClick={handleSpeakClick}>Click to Speak Text</button>
            <button className="btn btn-primary mx-3" onClick={handleSpaceClick}>remove extra space</button>

            
            
        </div>
        <div className="container my-3" style={{color: props.mode === 'light' ? '#041818' : 'white'}}>
            <h2>Your text summary</h2>
            <p>{text.split(" ").length} words and {text.length} characters</p>
            <p>{0.008*text.split(" ").length} Minutes read</p>

            <h3>Preview</h3>
            <p>{text.length>0?text:"enter in above box to view here in preview"}</p>
        </div>

    </>
  )
}
