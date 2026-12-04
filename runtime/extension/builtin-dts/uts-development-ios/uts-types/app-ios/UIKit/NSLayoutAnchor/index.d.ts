import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export class NSLayoutAnchor<AnchorType> extends ObjectiveC.NSObject{
    /**
     * Returns a constraint that defines one item’s attribute as less than or equal to another item’s attribute plus a constant offset.
     * @paramLabel equalTo
     */
    constraint<AnchorType>(equalTo: UIKit.NSLayoutAnchor<AnchorType>): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines one item’s attribute as less than or equal to another item’s attribute plus a constant offset.
     * @paramLabel greaterThanOrEqualTo
     */
    constraint<AnchorType>(greaterThanOrEqualTo: UIKit.NSLayoutAnchor<AnchorType>): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines one item’s attribute as less than or equal to another item’s attribute plus a constant offset.
     * @paramLabel lessThanOrEqualTo
     */
    constraint<AnchorType>(lessThanOrEqualTo: UIKit.NSLayoutAnchor<AnchorType>): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines one item’s attribute as less than or equal to another item’s attribute plus a constant offset.
     * @paramLabel equalTo
     * @paramLabel constant
     */
    constraint<AnchorType>(equalTo: UIKit.NSLayoutAnchor<AnchorType>, constant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines one item’s attribute as less than or equal to another item’s attribute plus a constant offset.
     * @paramLabel greaterThanOrEqualTo
     * @paramLabel constant
     */
    constraint<AnchorType>(greaterThanOrEqualTo: UIKit.NSLayoutAnchor<AnchorType>, constant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    /**
     * Returns a constraint that defines one item’s attribute as less than or equal to another item’s attribute plus a constant offset.
     * @paramLabel lessThanOrEqualTo
     * @paramLabel constant
     */
    constraint<AnchorType>(lessThanOrEqualTo: UIKit.NSLayoutAnchor<AnchorType>, constant: CoreGraphics.CGFloat): UIKit.NSLayoutConstraint;
    constructor<AnchorType>();
}