import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * Surface characteristics that determine the acoustic properties of an object. 
 */
export class PHASEMaterial extends ObjectiveC.NSObject{
    /**
     * Creates a material with the given preset.
     * @paramLabel engine
     * @paramLabel preset
     */
    constructor(engine: PHASE.PHASEEngine, preset: PHASE.PHASEMaterialPreset);
}