import paper from 'paper';

export interface ArcParams {
    center: paper.Point;
    radius: number;
    points: number;
    width: number;
}

export function createArcLayer(params: ArcParams): paper.Group {
    const { center, radius, points, width } = params;
    const group = new paper.Group();
    const angleStep = 360 / points;

    for (let i = 0; i < points; i++) {
        const startAngle = i * angleStep;
        const endAngle = (i + 1) * angleStep;

        // Create the arc segment path
        const segment = new paper.Path.Arc({
            from: new paper.Point(radius, 0).rotate(startAngle, center),
            through: new paper.Point(radius, 0).rotate(startAngle + angleStep / 2, center),
            to: new paper.Point(radius, 0).rotate(endAngle, center)
        });

        // Add the outer arc and close the shape
        segment.arcTo(new paper.Point(radius + width, 0).rotate(endAngle, center));
        segment.arcTo(new paper.Point(radius + width, 0).rotate(startAngle, center));
        segment.closePath();

        segment.fillColor = new paper.Color('#43AA8B');
        group.addChild(segment);
    }

    group.position = center;
    return group;
}