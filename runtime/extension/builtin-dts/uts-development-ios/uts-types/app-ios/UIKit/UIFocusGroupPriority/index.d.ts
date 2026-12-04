import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The importance of an item within a focus group, used by the focus system to determine the group’s primary item.
 */
export class UIFocusGroupPriority{
    /**
     * Creates a focus group priority with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.Int);
    /**
     * Creates a focus group priority with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * The lowest focus group priority, assigned by default.
     */
    static ignored: UIKit.UIFocusGroupPriority
    /**
     * The focus group priority of a previously focused item.
     */
    static previouslyFocused: UIKit.UIFocusGroupPriority
    /**
     * The focus group priority that indicates an item is more important than others.
     */
    static prioritized: UIKit.UIFocusGroupPriority
    /**
     * The focus group priority of the currently focused item, the highest possible priority.
     */
    static currentlyFocused: UIKit.UIFocusGroupPriority
}