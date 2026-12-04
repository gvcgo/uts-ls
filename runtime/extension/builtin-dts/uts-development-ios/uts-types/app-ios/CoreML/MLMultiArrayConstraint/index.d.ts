import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Foundation from 'Foundation';

/**
 * The shape and data type constraints for a multidimensional array feature.
 */
export class MLMultiArrayConstraint extends ObjectiveC.NSObject{
    /**
     * The shape of the multi array.
     */
    shape: Foundation.NSNumber[]
    /**
     * The type for the multi array.
     */
    dataType: CoreML.MLMultiArrayDataType
    /**
     * The constraint on the shape of the multiarray.
     */
    shapeConstraint: CoreML.MLMultiArrayShapeConstraint
    constructor();
}