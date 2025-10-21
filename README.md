# Bot Battlr - React Application

## Description
Bot Battlr is a web application that allows users to browse through a list of robots, view their details, and enlist them into their army. The application demonstrates the use of React components, state management, and RESTful API interactions.

## Features
- View a collection of available bots
- Enlist bots in your army
- Release bots from your army
- Permanently discharge bots from service
- Each bot can only be enlisted once
- Responsive grid layout for bot display

## Installation
1. Clone the repository
```bash
git clone <repository-url>
cd bot-battlr
```

2. Install dependencies
```bash
npm install
```

3. Start the JSON server (for the backend)
```bash
json-server --watch db.json
```

4. Start the React application (in a new terminal)
```bash
npm start
```

## Usage
- **View Bots**: Browse through the collection of available bots in the main display area
- **Enlist Bot**: Click on any bot card in the collection to add it to your army
- **Release Bot**: Click on a bot in your army to release it back to the collection
- **Discharge Bot**: Click the red "x" button on any bot card to permanently remove it from both your army and the collection

## API Endpoints
The application uses the following endpoints:
- GET `/bots` - Fetch all available bots
- DELETE `/bots/:id` - Permanently remove a bot from the database

## Components
1. **App.js**: Main component that manages state and routing
2. **BotCollection.js**: Displays all available bots
3. **YourBotArmy.js**: Shows enlisted bots in your army

## State Management
The application manages the following states:
- List of all bots
- List of enlisted bots (army)
- Bot enlistment status

## Styling
The application uses CSS Grid for responsive layout and includes:
- Card-based design for bot display
- Hover effects for interactive elements
- Responsive grid layout
- Clear visual hierarchy

## Technical Requirements
- Node.js
- npm or yarn
- JSON Server
- React.js

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
This project is licensed under the MIT License.

## Project Structure
```
bot-battlr/
├── src/
│   ├── Components/
│   │   ├── BotCollection.js
│   │   └── YourBotArmy.js
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   └── App.css
├── public/
│   └── index.html
├── db.json
├── package.json
└── README.md
```