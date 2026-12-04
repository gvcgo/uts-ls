import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A base class for classes that define the configuration for a new acceleration structure.
 */
export class MTLAccelerationStructureDescriptor extends ObjectiveC.NSObject{
    /**
     * The options that describe how you intend to use the acceleration structure.
     */
    usage: Metal.MTLAccelerationStructureUsage
    constructor();
}