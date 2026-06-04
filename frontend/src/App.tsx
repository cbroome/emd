import './App.css';
import { CreditCardValidator } from './components/CreditCardValidator';

function App() {
    return (
        <>
            <section id="center">
                <div className="container">
                    <h1>Credit Card Validator</h1>

                    <div>
                        <CreditCardValidator />
                    </div>
                </div>
            </section>
        </>
    );
}

export default App;
