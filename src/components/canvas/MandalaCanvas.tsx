import React, { useRef, useEffect } from 'react';
import paper from 'paper';
import { createSpikeLayer } from '../../lib/shapes/spike';
import { createArcLayer } from '../../lib/shapes/arc';
import type { Layer } from '../../types';

interface MandalaCanvasProps {
    layers: Layer[];
    center: paper.Point;
}

const MandalaCanvas: React.FC<MandalaCanvasProps> = ({ layers, center }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            paper.setup(canvas);
        }
    }, []);

    useEffect(() => {
        if (!paper.project) return;
        paper.project.clear();

        // We just draw the layers directly. No more complex grouping or mask logic.
        layers.forEach(layer => {
            const fullParams = { ...layer.params, center };
            switch (layer.type) {
                case 'spike':
                    createSpikeLayer(fullParams);
                    break;
                case 'arc':
                    createArcLayer(fullParams);
                    break;
            }
        });

    }, [layers, center]);

    return (
        // Apply our new CSS clipper class to this container div
        <div className="mandala-clipper">
            <canvas
                ref={canvasRef}
                id="mandala-canvas"
                width="500"
                height="500"
                style={{ backgroundColor: 'white' }} // The canvas background is white
            ></canvas>
        </div>
    );
};

export default MandalaCanvas;