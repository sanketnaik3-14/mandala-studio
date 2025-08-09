import paper from 'paper';

export interface SpikeParams {
    center: paper.Point;
    radius: number;
    points: number;
    height: number;
}

export function createSpikeLayer(params: SpikeParams): paper.Group {
    const { center, radius, points, height } = params;

    const group = new paper.Group();
    const angleStep = 360 / points;

    for (let i = 0; i < points; i++) {
        const angleRad = (i * angleStep) * (Math.PI / 180);
        const halfAngleRad = (angleStep / 4) * (Math.PI / 180);

        const tip = new paper.Point(
            center.x + (radius + height) * Math.cos(angleRad),
            center.y + (radius + height) * Math.sin(angleRad)
        );
        const baseLeft = new paper.Point(
            center.x + radius * Math.cos(angleRad - halfAngleRad),
            center.y + radius * Math.sin(angleRad - halfAngleRad)
        );
        const baseRight = new paper.Point(
            center.x + radius * Math.cos(angleRad + halfAngleRad),
            center.y + radius * Math.sin(angleRad + halfAngleRad)
        );

        // --- THE FIX ---
        // Instead of new paper.Path.Triangle(...), we create the path manually.
        const spike = new paper.Path({
            segments: [baseLeft, tip, baseRight],
            closed: true, // This tells Paper.js to connect the last point back to the first
            fillColor: new paper.Color('#E9C46A')
        });

        group.addChild(spike);
    }

    return group;
}