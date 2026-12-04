import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that configures how a function fetches input data for an attribute.
 */
export class MTLBufferLayoutDescriptor extends ObjectiveC.NSObject{
    /**
     * The distance, in bytes, between entries in the buffer for the attribute.
     */
    stride: Swift.Int
    /**
     * Determines which aspect of command execution triggers data fetches.
     */
    stepFunction: Metal.MTLStepFunction
    /**
     * The rate at which data is fetched by the step function.
     */
    stepRate: Swift.Int
    constructor();
}