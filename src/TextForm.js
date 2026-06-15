import React, {useState}  from 'react'

export default function TextForm(props) {
  const [Text, setText] = useState("")

  const handleupCase = () => {
    let NewText = Text.toUpperCase();
    setText(NewText);
    props.showAlert("Converted to Upper case", "success");
  }
  const handleonchange = (event)=>{
    setText(event.target.value)
  }
  const handleLoCase = ()=>{
    let NewText = Text.toLowerCase();
    setText(NewText);
    props.showAlert("Converted to Lower case", "success");
  }
  const handleClearText = ()=>{
    let NewText = '';
    setText('')
    props.showAlert("Text Cleared", "success");
  }
  const handleTextCopy = ()=>{
    let Text = document.getElementById('my-Box');
    Text.select();
    navigator.clipboard.writeText(Text.value);
    props.showAlert("Text Copied", "success");
  }
  const handleExtraspace = ()=>{
    let NewText = Text.replace(/\s+/g, " ").trim();
  setText(NewText);
  props.showAlert("Extra Spaces Removed", "success");
  }
  return (
    <>
    <div className="container" style={{color: props.mode==='light'?'black':'white'}}>
      <div className="mb-3">
  <h1>{props.heading}</h1>
  <label htmlFor="my-Box"></label>
  <textarea className="form-control" value={Text} id="my-Box" onChange={handleonchange} style={{backgroundColor: props.mode==='dark'?'black':'white', color:props.mode==='light'?'black':'white'}}rows="8" ></textarea>
</div>
<button className="btn btn-primary mx-2" onClick={handleupCase}>Convert to upper Case</button>
<button className="btn btn-primary" onClick={handleLoCase}>Convert to Lowercase Case</button>
<button className="btn btn-primary mx-2" onClick={handleClearText}>Clear text</button>
<button className="btn btn-primary mx-2" onClick={handleExtraspace}>Clear Extra spacing</button>
<button className="btn btn-primary mx-2" onClick={handleTextCopy}>Copy Text</button>
    </div>
    <div className="container2" style={{color: props.mode==='light'?'black':'white'}}>
      <h1>Your Text Summary Here</h1>
      <p>{Text.split(" ").filter((element)=>{return element.length!=0}).length && Text.split(" ").length>1?Text.split(" ").length : "0 Words"} and {Text.length} characters</p>
      <p>{0.008 * Text.split(" ").length} Minutes</p>
      <h2>Preview</h2>
      <p>{Text.length>0?Text:"Entre something to preview it Here"}</p>
    </div>
</>
  )
}
