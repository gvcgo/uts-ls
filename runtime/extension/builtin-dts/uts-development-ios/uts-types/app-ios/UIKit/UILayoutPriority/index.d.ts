import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The layout priority is used to indicate to the constraint-based layout system which constraints are more important, allowing the system to make appropriate tradeoffs when satisfying the constraints of the system as a whole.
 */
export class UILayoutPriority{
    /**
     * Creates a layout priority structure with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates a layout priority structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Float);
    rawValue: Swift.Float
    /**
     * A required constraint.
     */
    static required: UIKit.UILayoutPriority
    /**
     * The priority level with which a button resists compressing its content.
     */
    static defaultHigh: UIKit.UILayoutPriority
    /**
     * The priority level for a drag that may end up resizing the window’s scene.
     */
    static dragThatCanResizeScene: UIKit.UILayoutPriority
    /**
     * The priority level at which the window’s scene prefers to stay the same size.
     */
    static sceneSizeStayPut: UIKit.UILayoutPriority
    /**
     * The priority level for a drag that won’t resize the window’s scene.
     */
    static dragThatCannotResizeScene: UIKit.UILayoutPriority
    /**
     * The priority level at which a button hugs its contents horizontally.
     */
    static defaultLow: UIKit.UILayoutPriority
    /**
     * The priority level with which the view wants to conform to the target size in that computation.
     */
    static fittingSizeLevel: UIKit.UILayoutPriority
}