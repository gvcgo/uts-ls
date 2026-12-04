import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that specify an edge or a set of edges, taking the user interface layout direction into account.
 */
export class UIDirectionalRectEdge{
    /**
     * Creates an edge with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The top edge.
     */
    static top: UIKit.UIDirectionalRectEdge
    /**
     * The leading edge.
     */
    static leading: UIKit.UIDirectionalRectEdge
    /**
     * The bottom edge.
     */
    static bottom: UIKit.UIDirectionalRectEdge
    /**
     * The trailing edge.
     */
    static trailing: UIKit.UIDirectionalRectEdge
    /**
     * All edges.
     */
    static all: UIKit.UIDirectionalRectEdge
}