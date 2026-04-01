import { Body } from 'matter-js';
import { LabelsE } from './phisics/LabelsE';

export function getBodyByLabel(bodies: Body[], label: LabelsE) {
    return bodies.find((body) => body.label === label);
}
