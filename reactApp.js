function Calculator() {
  const [input, setInput] = React.useState("");

  function handleClick(value) {
    if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "C") {
      setInput("");
    } else {
      setInput(input + value);
    }
  }

  const buttons = ["1","2","3","+","4","5","6","-","7","8","9","*","C","0","=","/"];

  return (
    <div style={{maxWidth:"200px",margin:"auto",textAlign:"center"}}>
      <input type="text" value={input} readOnly style={{width:"100%",marginBottom:"10px"}} />
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"5px"}}>
        {buttons.map(b => (
          <button key={b} onClick={() => handleClick(b)}>{b}</button>
        ))}
      </div>
    </div>
  );
}

ReactDOM.render(<Calculator />, document.getElementById("root"));
