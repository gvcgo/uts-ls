import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A description of a new library of procedurally generated functions.
 */
export class MTLStitchedLibraryDescriptor extends ObjectiveC.NSObject{
    /**
     * The function graphs that define the new stitched library’s functions.
     */
    functionGraphs: Metal.MTLFunctionStitchingGraph[]
    /**
     * The list of functions for creating the stitched library.
     */
    functions: Metal.MTLFunction[]
    constructor();
}