import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An audio-layering object that produces environmental effects and plays sound with a 3D position and orientation.
 */
export class PHASESpatialMixerDefinition extends PHASE.PHASEMixerDefinition{
    /**
     * Creates a named mixer with the designated spatial pipeline.
     * @paramLabel spatialPipeline
     */
    constructor(spatialPipeline: PHASE.PHASESpatialPipeline);
    /**
     * Creates a named mixer with the designated spatial pipeline.
     * @paramLabel spatialPipeline
     * @paramLabel identifier
     */
    constructor(spatialPipeline: PHASE.PHASESpatialPipeline, identifier: Swift.String);
    /**
     * An object that adds sound layers for environmental effects.
     */
    spatialPipeline: PHASE.PHASESpatialPipeline
    /**
     * An effect that changes sound as it carries over a distance.
     */
    distanceModelParameters: PHASE.PHASEDistanceModelParameters
    /**
     * A data set that determines how well the listener hears depending on its direction relative to a sound source.
     */
    listenerDirectivityModelParameters: PHASE.PHASEDirectivityModelParameters
    /**
     * A data set that directs sound such that it's louder when directed at the listener.
     */
    sourceDirectivityModelParameters: PHASE.PHASEDirectivityModelParameters
}