import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * An interface for a range expression, which you typically use with subscripts of shaped array types.
 */
export interface MLShapedArrayRangeExpression{
    /**
     * Returns the range of indices the range expression describes within a collection.
     * @paramLabel toShapedArrayAxis
     */
    relative<MLShapedArrayRangeExpression>(toShapedArrayAxis: Swift.Range<Swift.Int>): Swift.Range<Swift.Int>;
}