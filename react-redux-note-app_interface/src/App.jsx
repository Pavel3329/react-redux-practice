import Header from "./components/header";
import Main from "./components/main";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;

// В этом проекте мы объединяем несколько ранее изученных концепций: useState, props, callbacks, Lifting State Up, Redux и иммутабельность.
