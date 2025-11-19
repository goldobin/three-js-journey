import { extend, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import CustomObject from "./CustomObject";

extend({ OrbitControls });

export default function Experience() {
    
    const { camera, gl: { domElement } } = useThree()
    
    const group = useRef()
    const box = useRef()
    
    /**
     * clock is a THREE.Clock object
     */
    useFrame(({ clock }) => {
        box.current.rotation.y = clock.getElapsedTime()
        // group.current.rotation.y = clock.getElapsedTime()
    });
    
    return <>
        <orbitControls args={ [ camera, domElement ] }/>
        <directionalLight position={ [ 1, 2, 3 ] } intensity={ 1.5 }/>
        <ambientLight intensity={ 0.2 }/>
        
        <group ref={ group }>
            <mesh position-x={ -2 }>
                <sphereGeometry attach="geometry" args={ [ 1, 16, 16 ] }/>
                <meshStandardMaterial attach="material" color="hotpink"/>
            </mesh>
            <mesh ref={ box } scale={ 1.5 } position-x={ 2 }>
                <boxGeometry/>
                <meshStandardMaterial color="mediumpurple" wireframe={ false }/>
            </mesh>
            <mesh position-y={ -1 } rotation-x={ -Math.PI / 2.0 }>
                <planeGeometry args={ [ 8, 8 ] }/>
                <meshStandardMaterial color="greenyellow"/>
            </mesh>
            <CustomObject trianglesCount={6}/>
        </group>
    </>
}