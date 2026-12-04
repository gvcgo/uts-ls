import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A rectangular area that can interact with Auto Layout. 
 */
export class UILayoutGuide extends ObjectiveC.NSObject{
    /**
     * The layout guide’s frame in its owning view’s coordinate system.
     */
    layoutFrame: CoreFoundation.CGRect
    /**
     * The view that owns this layout guide.
     */
    owningView: UIKit.UIView
    /**
     * A string used to identify the layout guide.
     */
    identifier: Swift.String
    /**
     * A layout anchor representing the leading edge of the layout guide’s frame.
     */
    leadingAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the trailing edge of the layout guide’s frame.
     */
    trailingAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the left edge of the layout guide’s frame.
     */
    leftAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the right edge of the layout guide’s frame.
     */
    rightAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the top edge of the layout guide’s frame.
     */
    topAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the bottom edge of the layout guide’s frame.
     */
    bottomAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the width of the layout guide’s frame.
     */
    widthAnchor: UIKit.NSLayoutDimension
    /**
     * A layout anchor representing the height of the layout guide’s frame.
     */
    heightAnchor: UIKit.NSLayoutDimension
    /**
     * A layout anchor representing the horizontal center of the layout guide’s frame.
     */
    centerXAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the vertical center of the layout guide’s frame.
     */
    centerYAnchor: UIKit.NSLayoutYAxisAnchor
    constructor();
    /**
     * The constraints that impact the layout of the guide.
     * @paramLabel for
     */
    constraintsAffectingLayout(_for: UIKit.NSLayoutConstraint.Axis): UIKit.NSLayoutConstraint[];
    /**
     * A Boolean value indicating whether the constraints impacting the layout guide specify its location ambiguously.
     */
    hasAmbiguousLayout: Swift.Bool
}