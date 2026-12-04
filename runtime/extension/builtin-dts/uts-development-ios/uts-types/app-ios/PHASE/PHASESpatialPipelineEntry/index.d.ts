import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Swift from 'Swift';

/**
 * An audio layer with an adjustable volume for a spatial mixer's output.
 */
export class PHASESpatialPipelineEntry extends ObjectiveC.NSObject{
    /**
     * The amount of audio signal to add to the output.
     */
    sendLevel: Swift.Double
    /**
     * A parameter that gradually updates the amount of audio signal that passes through to the output. 
     */
    sendLevelMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition
    constructor();
}