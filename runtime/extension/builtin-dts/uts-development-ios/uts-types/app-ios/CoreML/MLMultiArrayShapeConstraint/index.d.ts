import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * The lists of shapes or ranges of shapes that constrain a multiarray feature.
 */
export class MLMultiArrayShapeConstraint extends ObjectiveC.NSObject{
    /**
     * The type of the shape constraint. 
     */
    type: CoreML.MLMultiArrayShapeConstraintType
    /**
     * The allowable range for a dimention of the multiarray.
     */
    sizeRangeForDimension: Foundation.NSValue[]
    /**
     * Array of allowed shapes for a multiarray feature.
     */
    enumeratedShapes: Foundation.NSNumber[][]
    constructor();
}