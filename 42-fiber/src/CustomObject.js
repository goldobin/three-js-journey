import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";

export default function CustomObject({ trianglesCount = 10 }) {
    
    const verticesCount = trianglesCount * 3
    
    const positions = useMemo(() => {
        const positions = new Float32Array(verticesCount * 3)
        
        console.log("verticesCount", verticesCount)
        
        for (let i = 0; i < verticesCount; i++) {
            let ix = i * 3, iy = i * 3 + 1, iz = i * 3 + 2
            positions[ ix ] = Math.random() * 2 - 1
            positions[ iy ] = Math.random() * 2 - 1
            positions[ iz ] = Math.random() * 2 - 1
        }
        
        return positions
    }, [ trianglesCount ])
    
    return <mesh>
        <bufferGeometry>
            <bufferAttribute
                attach="attributes-position"
                array={ positions }
                count={ verticesCount }
                itemSize={ 3 }
            />
        </bufferGeometry>
        <meshBasicMaterial color="red" side={ THREE.DoubleSide }/>
    </mesh>
}