import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * A base class for a sound's rate of change over distance.
 */
export class PHASEDistanceModelParameters extends ObjectiveC.NSObject{
    /**
     * A distance over which the framework fades out the mixer's sound.
     */
    fadeOutParameters: PHASE.PHASEDistanceModelFadeOutParameters
}