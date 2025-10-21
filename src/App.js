import React, { useState } from 'react';
import BotCollection from './Components/BotCollection';
import YourBotArmy from './Components/YourBotArmy';
import './App.css';

function App() {
  const [bots, setBots] = useState([]);
  const [myArmy, setMyArmy] = useState([]);

  const enlistBot = (bot) => {
    if (!myArmy.find(b => b.id === bot.id)) {
      setMyArmy([...myArmy, bot]);
    }
  };

  const releaseBot = (bot) => {
    setMyArmy(myArmy.filter(b => b.id !== bot.id));
  };

  const dischargeBot = (bot) => {
    fetch(`http://localhost:3000/bots/${bot.id}`, {
      method: 'DELETE',
    })
      .then(r => r.json())
      .then(() => {
        setBots(bots.filter(b => b.id !== bot.id));
        setMyArmy(myArmy.filter(b => b.id !== bot.id));
      });
  };

  return (
    <div className="App">
      <YourBotArmy army={myArmy} releaseBot={releaseBot} dischargeBot={dischargeBot} />
      <BotCollection bots={bots} setBots={setBots} enlistBot={enlistBot} dischargeBot={dischargeBot} />
    </div>
  );
}

export default App;
