import About from './About';
import { useState } from 'react';
import './App.css';
import Navbar from './Navbar';
import TextForm from './TextForm';
//import { Routes, Route } from 'react-router-dom';
import Alert from './Alert';

function App() {
  const [mode, setmode] = useState('light');
  const [alert, setalert] = useState(null);

  const showAlert = (message, type) => {
    setalert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setalert(null);
    }, 1000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = 'black';
      showAlert("Dark Mode has been enabled", "success");
    } else {
      setmode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode has been enabled", "success");
    }
  };
  
  return (
    <>
      <Navbar title="Text Utils" link="About Us" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />

      <div className="container">
        {/*<Routes>*/}
          {/*<Route*/}
            {/*exact path="/"
            element={*/
              <TextForm
                heading="Enter the Text to Analyze Below"
                mode={mode}
                showAlert={showAlert}
              />
            }
          {/*<Route exact path="/about" element={<About/>} />
        </Routes>*/}
      </div>
    </>
  );
}

export default App;