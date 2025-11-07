import './App.css';

function App() {
  // Javascript code

  const user = {
    name: "Beni Nzau",
    age: 25,
    email : "nbimpula@gmail.com",
    hobbies: ["Musique", "Football", "Lecture"]
  };
  // Fonction pour determiner le style base sur l'age de l'utilisateur
  const getAgeStyle = (age) =>  {
    if (age < 18){
      return {background: "red"};
    } else if ( age < 25){
      return {background: "yellow"};
    } else {
      return {background: "green"};
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h3>Carte Utilisateur</h3>
        <div className='user-card' style={getAgeStyle(user.age)}>
          
            <div>Nom : {user.name}</div>
            <div>Age : {user.age}</div>
            <div>Email : {user.email}</div>
          
          {user.hobbies.map((hobby, index) => (
            <div key={index} className='hobby'>{hobby}</div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
