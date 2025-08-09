import { useState } from 'react';
import MandalaCanvas from './components/canvas/MandalaCanvas';
import paper from 'paper';
import type { Layer } from './types';

const initialLayers: Layer[] = [
  { id: 1, type: 'arc', params: { points: 8, radius: 80, width: 40 } },
  { id: 2, type: 'spike', params: { points: 32, radius: 130, height: 60 } },
];

function App() {
  const [layers, setLayers] = useState<Layer[]>(initialLayers);

  const updateLayerParams = (layerId: number, newParams: any) => {
    setLayers(layers.map(layer =>
      layer.id === layerId ? { ...layer, params: { ...layer.params, ...newParams } } : layer
    ));
  };

  return (
    <div className="app-container">
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>

        <MandalaCanvas layers={layers} center={new paper.Point(250, 250)} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Mandala Studio</h2>
          {layers.map(layer => (
            <div key={layer.id} style={{ backgroundColor: '#374151', padding: '1rem', borderRadius: '0.5rem' }}>
              <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Layer {layer.id} ({layer.type})</h3>
              {/* ... (rest of the controls are the same) ... */}
              {layer.type === 'spike' && (
                <>
                  <div>
                    <label>Points: {layer.params.points}</label>
                    <input type="range" min="3" max="60" value={layer.params.points} onChange={(e) => updateLayerParams(layer.id, { points: Number(e.target.value) })} style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label>Height: {layer.params.height}</label>
                    <input type="range" min="10" max="150" value={layer.params.height} onChange={(e) => updateLayerParams(layer.id, { height: Number(e.target.value) })} style={{ width: '100%' }} />
                  </div>
                </>
              )}
              {layer.type === 'arc' && (
                <>
                  <div>
                    <label>Points: {layer.params.points}</label>
                    <input type="range" min="3" max="60" value={layer.params.points} onChange={(e) => updateLayerParams(layer.id, { points: Number(e.target.value) })} style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label>Width: {layer.params.width}</label>
                    <input type="range" min="10" max="150" value={layer.params.width} onChange={(e) => updateLayerParams(layer.id, { width: Number(e.target.value) })} style={{ width: '100%' }} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;