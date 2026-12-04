import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A description of a function object to create.
 */
export class MTLFunctionDescriptor extends ObjectiveC.NSObject{
    /**
     * The name of the function to fetch from the library.
     */
    name: Swift.String
    /**
     * A new name for the created function object.
     */
    specializedName: Swift.String
    /**
     * The set of constant values assigned to the function constants.
     */
    constantValues: Metal.MTLFunctionConstantValues
    /**
     * Flags specifying how Metal should create the new function object.
     */
    options: Metal.MTLFunctionOptions
    /**
     * The binary archives to search for a previously-compiled version of this function.
     */
    binaryArchives: Metal.MTLBinaryArchive[]
    constructor();
}