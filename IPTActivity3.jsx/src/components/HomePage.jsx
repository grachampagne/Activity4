import { useEffect } from 'react';

export default function HomePage() {
    useEffect(() => {
        document.title = 'Home';
    }, []);

    return (
        <div className="home-page">
            <h1>IPT 2</h1>

            <section className="concept-section">
                <h2>Conditional Rendering</h2>
                <p>
                    Conditional rendering in React allows us to render different UI elements based on certain conditions. 
                    We can use JavaScript operators like if statements, ternary operators, or logical && to conditionally render components or elements. 
                    This is useful for displaying different content based on user interactions, authentication status, or any other dynamic conditions in our application.
                </p>
            </section>

            <section className="concept-section">
                <h2>useEffect Hook</h2>
                <p>
                    The useEffect hook is a powerful tool in React that allows us to perform side effects in our functional components.
                     It takes a function as an argument and runs it after the component renders. 
                     We can also specify dependencies to control when the effect runs. 
                     For example, we can use useEffect to fetch data from an API when the component mounts or to update the document title based on state changes.
                </p>
            </section>

            <section className="concept-section">
                <h2>Routing Components (BrowserRouter, Routes, Route, Link)</h2>
                <ul>
                    <li><strong>BrowserRouter:</strong> The router implementation that uses the HTML5 history API to keep your UI in sync with the URL.</li>
                    <li><strong>Routes:</strong> A container for Route components, which define the mapping between URL paths and components to render.</li>
                    <li><strong>Route:</strong> Defines a mapping between a URL path and a component to render when that path is accessed.</li>
                    <li><strong>Link:</strong> Used to create navigational links that allow users to navigate between different routes without reloading the page.</li>
                </ul> 
            </section>
        </div>
    );
}