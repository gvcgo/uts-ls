export * from "./Flags"

import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * An object that specifies the volume of optional environmental effects.
 */
export class PHASESpatialPipeline extends ObjectiveC.NSObject{
    /**
     * Creates a spatial pipeline with the specified flags.
     * @paramLabel flags
     */
    constructor(flags: PHASE.PHASESpatialPipeline.Flags);
    /**
     * A collection of environmental effects to include in the output.
     */
    flags: PHASE.PHASESpatialPipeline.Flags
    /**
     * Audio layers for environmental effects to add to the output.
     */
    entries: 
}