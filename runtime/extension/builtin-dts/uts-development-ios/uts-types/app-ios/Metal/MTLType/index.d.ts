import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A description of a data type.
 */
export class MTLType extends ObjectiveC.NSObject{
    /**
     * The data type of the function argument.
     */
    dataType: Metal.MTLDataType
    constructor();
}