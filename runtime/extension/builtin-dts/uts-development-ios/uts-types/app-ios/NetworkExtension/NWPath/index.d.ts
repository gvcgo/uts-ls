import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The path made by a network connection, including information about its viability.
 */
export class NWPath extends ObjectiveC.NSObject{
    /**
     * The evaluated status of the network path.
     */
    status: NetworkExtension.NWPathStatus
    /**
     * A Boolean that indicates whether or not the path uses an expensive interface.
     */
    isExpensive: Swift.Bool
    isConstrained: Swift.Bool
    /**
     * Comparison method for 
 objects.
     * @paramLabel to
     */
    isEqual(to: NetworkExtension.NWPath): Swift.Bool;
    constructor();
}