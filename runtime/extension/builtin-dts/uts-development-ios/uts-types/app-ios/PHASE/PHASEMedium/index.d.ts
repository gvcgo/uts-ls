export * from "./Preset"

import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * A property or quality of the environment that affects how sound travels.
 */
export class PHASEMedium extends ObjectiveC.NSObject{
    /**
     * Creates a medium.
     * @paramLabel engine
     * @paramLabel preset
     */
    constructor(engine: PHASE.PHASEEngine, preset: PHASE.PHASEMedium.Preset);
}