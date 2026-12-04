import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An object that plays audio from a 3D location and orientation in a scene.
 */
export class PHASESource extends PHASE.PHASEObject{
    /**
     * Creates a voluminous area in the environment from which sound emanates.
     * @paramLabel engine
     */
    constructor(engine: PHASE.PHASEEngine);
    /**
     * Creates a voluminous area in the environment from which sound emanates.
     * @paramLabel engine
     * @paramLabel shapes
     */
    constructor(engine: PHASE.PHASEEngine, shapes: PHASE.PHASEShape[]);
    /**
     * The amount of sound the source emanates.
     */
    gain: Swift.Double
    /**
     * An array of shapes that collectively define the audio-emitting surface area of a volumetric source.
     */
    shapes: PHASE.PHASEShape[]
}