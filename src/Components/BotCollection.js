import React, { useEffect } from "react";

function BotCollection({ bots, setBots, enlistBot, dischargeBot }) {
    useEffect(() => {
        fetch("http://localhost:3000/bots")
            .then(r => r.json())
            .then(data => setBots(data));
    }, [setBots]);

    return (
        <div className="bot-collection">
            {bots.map(bot => (
                <div key={bot.id} className="bot-card">
                    <div onClick={() => enlistBot(bot)}>
                        <img src={bot.avatar_url} alt={bot.name} />
                        <h2>{bot.name}</h2>
                        <p>Class: {bot.bot_class}</p>
                        <p>Health: {bot.health}</p>
                        <p>Damage: {bot.damage}</p>
                        <p>Armor: {bot.armor}</p>
                    </div>
                    <button
                        className="discharge-button"
                        onClick={(event) => {
                            event.stopPropagation();
                            dischargeBot(bot);
                        }}
                    >
                        x
                    </button>
                </div>
            ))}
        </div>
    );
}

export default BotCollection;