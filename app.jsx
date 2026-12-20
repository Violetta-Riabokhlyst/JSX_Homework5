import React from "react";

class App extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            animals: [],
            type: "Cow",
            name: "",
            age: ""
        };
    }

    componentDidMount() {
        const animals = JSON.parse(localStorage.getItem("farmAnimals")) || [];

        this.setState({
            animals: animals
        });
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.animals !== this.state.animals) {
            localStorage.setItem("farmAnimals", JSON.stringify(this.state.animals));
        }
    }

    addAnimal = (event) => {
        event.preventDefault();

        if (this.state.name === "" || this.state.age === "") {
            return;
        }

        const newAnimal = {
            id: Date.now(),
            type: this.state.type,
            name: this.state.name,
            age: Number(this.state.age),
            hunger: 50
        };

        this.setState({
            animals: [...this.state.animals, newAnimal],
            name: "",
            age: ""
        });
    };

    feedAnimal = (id) => {
        this.setState(prevState => ({
            animals: prevState.animals.map(animal =>
                animal.id === id
                    ? { ...animal, hunger: Math.max(0, animal.hunger - 20) }
                    : animal
            )
        }));
    };

    ageAnimals = () => {
        this.setState(prevState => ({
            animals: prevState.animals.map(animal => ({
                ...animal,
                age: animal.age + 1,
                hunger: Math.min(100, animal.hunger + 10)
            }))
        }));
    };

    deleteAnimal = (id) => {
        this.setState(prevState => ({
            animals: prevState.animals.filter(animal => animal.id !== id)
        }));
    };

    render() {
        return (
            <div className="farm">
                <h1>Farm Simulator</h1>

                <form onSubmit={this.addAnimal} className="animal-form">
                    <h2>Add an animal</h2>

                    <select
                        value={this.state.type}
                        onChange={(event) => this.setState({
                            type: event.target.value
                        })}
                    >
                        <option value="Cow">Cow</option>
                        <option value="Chicken">Chicken</option>
                        <option value="Pig">Pig</option>
                    </select>

                    <input
                        type="text"
                        placeholder="Animal name"
                        value={this.state.name}
                        onChange={(event) => this.setState({
                            name: event.target.value
                        })}
                    />

                    <input
                        type="number"
                        placeholder="Animal age"
                        min="0"
                        value={this.state.age}
                        onChange={(event) => this.setState({
                            age: event.target.value
                        })}
                    />

                    <button type="submit">Add Animal</button>
                </form>

                <button onClick={this.ageAnimals} className="time-button">
                    Advance Time
                </button>

                <div className="animals">
                    {this.state.animals.map(animal => (
                        <div className="animal-card" key={animal.id}>
                            <h2>{animal.name}</h2>

                            <p>Type: {animal.type}</p>
                            <p>Age: {animal.age}</p>
                            <p>Hunger: {animal.hunger}/100</p>

                            <div className="hunger-bar">
                                <div
                                    className="hunger-progress"
                                    style={{ width: animal.hunger + "%" }}
                                ></div>
                            </div>

                            <button onClick={() => this.feedAnimal(animal.id)}>
                                Feed
                            </button>

                            <button onClick={() => this.deleteAnimal(animal.id)}>
                                Delete
                            </button>
                        </div>
                    ))}
                </div>

                {this.state.animals.length === 0 && (
                    <p className="empty-message">
                        Your farm is empty. Add an animal!
                    </p>
                )}
            </div>
        );
    }
}

export default App;