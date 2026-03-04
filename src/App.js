import './App.css';
import Header from './Header';
import TeamList from './TeamList';
import teamData from './CollegeBasketballTeams.json';

function App() {
  return (
    <div className="App">
      <Header />
      <TeamList teams={teamData.teams} />
    </div>
  );
}

export default App;
