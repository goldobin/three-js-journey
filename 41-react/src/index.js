import { createRoot } from 'react-dom/client'
import App from './App'


import './index.css'

const root = createRoot(document.querySelector("#root"))

root.render(
    <div>
        <App clickerCount="2">
            <h1>Clickers</h1>
        </App>
    </div>
)

