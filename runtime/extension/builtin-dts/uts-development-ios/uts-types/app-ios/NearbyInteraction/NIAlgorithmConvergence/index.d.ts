import * as ObjectiveC from 'ObjectiveC';
import * as NearbyInteraction from 'NearbyInteraction';

/**
 * An object that provides the state and reason for user coaching recommendations.
 */
export class NIAlgorithmConvergence extends ObjectiveC.NSObject{
    /**
     * The current state of the framework's Camera Assistance feature.
     */
    status: NearbyInteraction.NIAlgorithmConvergenceStatus
}