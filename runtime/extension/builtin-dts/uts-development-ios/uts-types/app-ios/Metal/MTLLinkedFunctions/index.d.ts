import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A set of related functions that Metal links to when necessary to create the function object.
 */
export class MTLLinkedFunctions extends ObjectiveC.NSObject{
    /**
     * An array of function objects to link to the new function.
     */
    functions: Metal.MTLFunction[]
    /**
     * An array of function objects already compiled to a binary representation to link.
     */
    binaryFunctions: Metal.MTLFunction[]
    /**
     * An optional list of groups specifying which functions your shader can call at each call site.
     */
    groups: 
    /**
     * An array of function objects to link to the new function, without exporting the functions publicly.
     */
    privateFunctions: Metal.MTLFunction[]
    constructor();
}