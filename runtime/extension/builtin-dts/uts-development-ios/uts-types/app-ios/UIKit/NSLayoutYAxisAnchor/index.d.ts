import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A factory class for creating vertical layout constraint objects using a fluent API.
 */
export class NSLayoutYAxisAnchor extends UIKit.NSLayoutAnchor<UIKit.NSLayoutYAxisAnchor>{
    /**
     * Creates a layout dimension object from two anchors.
     * @paramLabel to
     */
    anchorWithOffset(to: UIKit.NSLayoutYAxisAnchor): UIKit.NSLayoutDimension;
    constructor();
    /**
     * Returns a constraint that defines the maximum distance by which the current anchor is positioned below the specified anchor.
     * @paramLabel equalToSystemSpacingBelow
     * @paramLabel multiplier
     */
    constraint(equalToSystemSpacingBelow: UIKit.NSLayoutYAxisAnchor, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum distance by which the current anchor is positioned below the specified anchor.
     * @paramLabel greaterThanOrEqualToSystemSpacingBelow
     * @paramLabel multiplier
     */
    constraint(greaterThanOrEqualToSystemSpacingBelow: UIKit.NSLayoutYAxisAnchor, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum distance by which the current anchor is positioned below the specified anchor.
     * @paramLabel lessThanOrEqualToSystemSpacingBelow
     * @paramLabel multiplier
     */
    constraint(lessThanOrEqualToSystemSpacingBelow: UIKit.NSLayoutYAxisAnchor, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
}