import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * An object with a shape and position that blocks audio from reaching the listener.
 */
export class PHASEOccluder extends PHASE.PHASEObject{
    /**
     * Creates an occluder with the given engine and shapes.
     * @paramLabel engine
     * @paramLabel shapes
     */
    constructor(engine: PHASE.PHASEEngine, shapes: PHASE.PHASEShape[]);
    /**
     * An array of shapes that collectively define the occluder's audio-deflecting surface and texture.
     */
    shapes: PHASE.PHASEShape[]
}