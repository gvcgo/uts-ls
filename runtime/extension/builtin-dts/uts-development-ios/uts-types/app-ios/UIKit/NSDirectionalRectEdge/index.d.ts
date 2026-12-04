import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that specify an edge or a set of edges, taking the user interface layout direction into account.
 */
export class NSDirectionalRectEdge{
    /**
     * Creates an edge with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The top edge.
     */
    static top: UIKit.NSDirectionalRectEdge
    /**
     * The leading edge.
     */
    static leading: UIKit.NSDirectionalRectEdge
    /**
     * The bottom edge.
     */
    static bottom: UIKit.NSDirectionalRectEdge
    /**
     * The trailing edge.
     */
    static trailing: UIKit.NSDirectionalRectEdge
    /**
     * All edges.
     */
    static all: UIKit.NSDirectionalRectEdge
}