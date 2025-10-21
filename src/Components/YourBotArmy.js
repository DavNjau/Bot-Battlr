import React from "react";

function YourBotArmy({ army, releaseBot, dischargeBot }) {
    return (
        <div className="your-bot-army">
            {army.map(bot => (
                <div key={bot.id} className="bot-card">
                    <div onClick={() => releaseBot(bot)}>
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

export default YourBotArmy;