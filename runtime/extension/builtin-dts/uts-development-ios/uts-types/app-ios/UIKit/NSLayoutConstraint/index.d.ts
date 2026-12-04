export * from "./Axis"
export * from "./FormatOptions"
export * from "./Attribute"
export * from "./Relation"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The relationship between two user interface objects that must be satisfied by the constraint-based layout system. 
 */
export class NSLayoutConstraint extends ObjectiveC.NSObject{
    /**
     * Creates constraints described by an ASCII art-like visual format string.
     * @paramLabel withVisualFormat
     * @paramLabel options
     * @paramLabel metrics
     * @paramLabel views
     */
    static constraints(withVisualFormat: Swift.String, options: UIKit.NSLayoutConstraint.FormatOptions, metrics: , views: ): UIKit.NSLayoutConstraint[];
    /**
     * Creates a constraint that defines the relationship between the specified attributes of the given views.
     * @paramLabel item
     * @paramLabel attribute
     * @paramLabel relatedBy
     * @paramLabel toItem
     * @paramLabel attribute
     * @paramLabel multiplier
     * @paramLabel constant
     */
    constructor(item: any, attribute: UIKit.NSLayoutConstraint.Attribute, relatedBy: UIKit.NSLayoutConstraint.Relation, toItem: any, attribute: UIKit.NSLayoutConstraint.Attribute, multiplier: CoreGraphics.CGFloat, constant: CoreGraphics.CGFloat);
    /**
     * The priority of the constraint.
     */
    priority: UIKit.UILayoutPriority
    /**
     * A Boolean value that determines whether the constraint should be archived by its owning view.
     */
    shouldBeArchived: Swift.Bool
    /**
     * The first object participating in the constraint.
     */
    firstItem: AnyObject
    /**
     * The second object participating in the constraint.
     */
    secondItem: AnyObject
    /**
     * The attribute of the first object participating in the constraint.
     */
    firstAttribute: UIKit.NSLayoutConstraint.Attribute
    /**
     * The attribute of the second object participating in the constraint.
     */
    secondAttribute: UIKit.NSLayoutConstraint.Attribute
    /**
     * The first anchor that defines the constraint.
     */
    firstAnchor: UIKit.NSLayoutAnchor<AnyObject>
    /**
     * The second anchor that defines the constraint.
     */
    secondAnchor: UIKit.NSLayoutAnchor<AnyObject>
    /**
     * The relation between the two attributes in the constraint.
     */
    relation: UIKit.NSLayoutConstraint.Relation
    /**
     * The multiplier applied to the second attribute participating in the constraint.
     */
    multiplier: CoreGraphics.CGFloat
    /**
     * The constant added to the multiplied second attribute participating in the constraint.
     */
    constant: CoreGraphics.CGFloat
    /**
     * The active state of the constraint.
     */
    isActive: Swift.Bool
    /**
     * Activates each constraint in the specified array.
     * @paramLabel _
     */
    static activate(param1: UIKit.NSLayoutConstraint[]): void;
    /**
     * Deactivates each constraint in the specified array.
     * @paramLabel _
     */
    static deactivate(param1: UIKit.NSLayoutConstraint[]): void;
    /**
     * Creates a constraint that defines the relationship between the specified attributes of the given views.
     */
    constructor();
    /**
     * The name that identifies the constraint.
     */
    identifier: Swift.String
}