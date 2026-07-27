import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Header.jsx';
import Food from './food.jsx';
import UserGreeting from './usergreeting.jsx';
import List from './list.jsx';
import Functions from './functions.jsx';
import DigitalClock from './DigitalClock.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Header name="App"/><UserGreeting isloggedIn={true} username="baby"/></>}/>
        <Route path="/food" element={<><Header name="App"/><Food /></>} />
        <Route path="/menu" element={<><Header name="App"/><List /></>} />
        <Route path="/functions" element={<><Header name="App"/><Functions /></>} />
        <Route path="/Clock" element={<DigitalClock />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;