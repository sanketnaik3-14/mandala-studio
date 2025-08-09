// src/types.ts

// This interface can now be safely imported by any component
export interface Layer {
    id: number;
    type: 'spike' | 'arc';
    params: any;
}