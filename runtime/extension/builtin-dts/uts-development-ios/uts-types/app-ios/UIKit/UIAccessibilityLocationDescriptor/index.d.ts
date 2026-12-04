import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An accessibility descriptor for a specific geometric point of interest within a view, for use by assistive apps.
 */
export class UIAccessibilityLocationDescriptor extends ObjectiveC.NSObject{
    /**
     * Initializes a new accessibility location descriptor with a specified view’s activation point.
     * @paramLabel name
     * @paramLabel view
     */
    constructor(name: Swift.String, view: UIKit.UIView);
    /**
     * Initializes a new accessibility location descriptor with a specified view’s activation point.
     * @paramLabel name
     * @paramLabel point
     * @paramLabel in
     */
    constructor(name: Swift.String, point: CoreFoundation.CGPoint, _in: UIKit.UIView);
    /**
     * Initializes a new accessibility location descriptor with a specified view’s activation point.
     * @paramLabel attributedName
     * @paramLabel point
     * @paramLabel in
     */
    constructor(attributedName: Foundation.NSAttributedString, point: CoreFoundation.CGPoint, _in: UIKit.UIView);
    /**
     * Returns the view associated with the accessibility location descriptor.
     */
    view: UIKit.UIView
    /**
     * Returns the geometric point of interest for the accessibility location descriptor within its associated view and in the coordinate space of the view.
     */
    point: CoreFoundation.CGPoint
    /**
     * Returns the plaintext string representation of the name for the accessibility location descriptor.
     */
    name: Swift.String
    /**
     * Returns the attributed string representation of the name for the accessibility location descriptor.
     */
    attributedName: Foundation.NSAttributedString
}