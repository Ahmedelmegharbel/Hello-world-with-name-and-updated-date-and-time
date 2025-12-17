function App(props) {
    const currDate = new Date(); 

    return (
        <div>
            <h1>Ahmed ElMegharbel</h1>
            <h2>Hello World!</h2>
            <h3>It is {currDate.toLocaleDateString()} and the time now is {currDate.toLocaleTimeString()}.</h3>
        </div>
    );
}

export default App;
