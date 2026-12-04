import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that defines how to attach a supplementary item to an item in a collection view.
 */
export class NSCollectionLayoutAnchor extends ObjectiveC.NSObject{
    /**
     * Creates an anchor with the specified edges to attach to, offset by the provided fractional value.
     * @paramLabel edges
     */
    constructor(edges: UIKit.NSDirectionalRectEdge);
    /**
     * Creates an anchor with the specified edges to attach to, offset by the provided fractional value.
     * @paramLabel edges
     * @paramLabel absoluteOffset
     */
    constructor(edges: UIKit.NSDirectionalRectEdge, absoluteOffset: CoreFoundation.CGPoint);
    /**
     * Creates an anchor with the specified edges to attach to, offset by the provided fractional value.
     * @paramLabel edges
     * @paramLabel fractionalOffset
     */
    constructor(edges: UIKit.NSDirectionalRectEdge, fractionalOffset: CoreFoundation.CGPoint);
    /**
     * The edges of the item an anchor is attached to.
     */
    edges: UIKit.NSDirectionalRectEdge
    /**
     * The floating-point value of the anchor's offset from the item it's attached to.
     */
    offset: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the anchor's offset is expressed as an absolute value.
     */
    isAbsoluteOffset: Swift.Bool
    /**
     * A Boolean value that indicates whether the anchor's offset is expressed as a fraction of its supplementary item's dimension.
     */
    isFractionalOffset: Swift.Bool
}