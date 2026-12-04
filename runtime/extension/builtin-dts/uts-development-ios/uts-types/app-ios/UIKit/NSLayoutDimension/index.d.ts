import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A factory class for creating size-based layout constraint objects using a fluent API. 
 */
export class NSLayoutDimension extends UIKit.NSLayoutAnchor<UIKit.NSLayoutDimension>{
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel equalToConstant
     */
    constraint(equalToConstant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel greaterThanOrEqualToConstant
     */
    constraint(greaterThanOrEqualToConstant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel lessThanOrEqualToConstant
     */
    constraint(lessThanOrEqualToConstant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel equalTo
     * @paramLabel multiplier
     */
    constraint(equalTo: UIKit.NSLayoutDimension, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel greaterThanOrEqualTo
     * @paramLabel multiplier
     */
    constraint(greaterThanOrEqualTo: UIKit.NSLayoutDimension, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel lessThanOrEqualTo
     * @paramLabel multiplier
     */
    constraint(lessThanOrEqualTo: UIKit.NSLayoutDimension, multiplier: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel equalTo
     * @paramLabel multiplier
     * @paramLabel constant
     */
    constraint(equalTo: UIKit.NSLayoutDimension, multiplier: CoreGraphics.CGFloat, constant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel greaterThanOrEqualTo
     * @paramLabel multiplier
     * @paramLabel constant
     */
    constraint(greaterThanOrEqualTo: UIKit.NSLayoutDimension, multiplier: CoreGraphics.CGFloat, constant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines the maximum size for the anchor’s size attribute.
     * @paramLabel lessThanOrEqualTo
     * @paramLabel multiplier
     * @paramLabel constant
     */
    constraint(lessThanOrEqualTo: UIKit.NSLayoutDimension, multiplier: CoreGraphics.CGFloat, constant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    constructor();
}