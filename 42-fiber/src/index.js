import { createRoot } from 'react-dom/client'
import './index.css'
import Experience from "./Experience";
import { Canvas } from "@react-three/fiber";

const root = createRoot(document.querySelector("#root"))


root.render(
    <Canvas>
        <Experience/>
    </Canvas>
)

