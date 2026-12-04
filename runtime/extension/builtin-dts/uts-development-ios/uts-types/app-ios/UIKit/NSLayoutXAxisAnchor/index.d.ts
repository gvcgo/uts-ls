import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A factory class for creating horizontal layout constraint objects using a fluent API.
 */
export class NSLayoutXAxisAnchor extends UIKit.NSLayoutAnchor<UIKit.NSLayoutXAxisAnchor>{
    /**
     * Creates a layout dimension object from two anchors.
     * @paramLabel to
     */
    anchorWithOffset(to: UIKit.NSLayoutXAxisAnchor): UIKit.NSLayoutDimension;
    constructor();
    /**
     * Returns a constraint that defines the maximum amount by which the current anchor trails the specified anchor.
     * @paramLabel equalToSystemSpacingAfter
     * @paramLabel multiplier
     */
    constraint(equalToSystemSpacingAfter: UIKit.NSLayoutXAxisAnchor, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum amount by which the current anchor trails the specified anchor.
     * @paramLabel greaterThanOrEqualToSystemSpacingAfter
     * @paramLabel multiplier
     */
    constraint(greaterThanOrEqualToSystemSpacingAfter: UIKit.NSLayoutXAxisAnchor, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum amount by which the current anchor trails the specified anchor.
     * @paramLabel lessThanOrEqualToSystemSpacingAfter
     * @paramLabel multiplier
     */
    constraint(lessThanOrEqualToSystemSpacingAfter: UIKit.NSLayoutXAxisAnchor, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
}