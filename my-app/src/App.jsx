import { useRef } from "react"

function App() {
  const divRef = useRef(null)

  const addParagraph = () => {
    const p = document.createElement("p")
    p.textContent = "This is a new paragraph."
     divRef.current.appendChild(p)
  }

  const removeParagraph = () => {
    if (divRef.current.lastChild) {
      divRef.current.removeChild(divRef.current.lastChild)
    }
  }

  return (
    <div>
      <button onClick={addParagraph}>Add Paragraph</button>
      <button onClick={removeParagraph}>Remove Last Paragraph</button>
      <div ref={divRef}></div>
    </div>
  )
}

export default App
