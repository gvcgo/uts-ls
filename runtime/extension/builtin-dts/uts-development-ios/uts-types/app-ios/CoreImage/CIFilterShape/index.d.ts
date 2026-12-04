import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreImage from 'CoreImage';

/**
 * A description of the bounding shape of a filter and the domain of definition for a filter operation.
 */
export class CIFilterShape extends ObjectiveC.NSObject{
    /**
     * Initializes a filter shape object with a rectangle.
     * @paramLabel rect
     */
    constructor(rect: CoreFoundation.CGRect);
    /**
     * Creates a filter shape that results from applying a transform to the current filter shape.
     * @paramLabel by
     * @paramLabel interior
     */
    transform(by: CoreFoundation.CGAffineTransform, interior: Swift.Bool): CoreImage.CIFilterShape;
    /**
     * Modifies a filter shape object so that it is inset by the specified x and y values.
     * @paramLabel x
     * @paramLabel y
     */
    insetBy(x: Swift.Int32, y: Swift.Int32): CoreImage.CIFilterShape;
    /**
     * Creates a filter shape that results from the union of the current filter shape and a rectangle.
     * @paramLabel with
     */
    union(_with: CoreImage.CIFilterShape): CoreImage.CIFilterShape;
    /**
     * Creates a filter shape that results from the union of the current filter shape and a rectangle.
     * @paramLabel with
     */
    union(_with: CoreFoundation.CGRect): CoreImage.CIFilterShape;
    /**
     * Creates a filter shape that represents the intersection of the current filter shape and a rectangle.
     * @paramLabel with
     */
    intersect(_with: CoreImage.CIFilterShape): CoreImage.CIFilterShape;
    /**
     * Creates a filter shape that represents the intersection of the current filter shape and a rectangle.
     * @paramLabel with
     */
    intersect(_with: CoreFoundation.CGRect): CoreImage.CIFilterShape;
    /**
     * The extent of the filter shape.
     */
    extent: CoreFoundation.CGRect
    /**
     * Initializes a filter shape object with a rectangle.
     */
    constructor();
}