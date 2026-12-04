import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An element that should be accessible to users with disabilities, but that isn’t accessible by default.
 */
export class UIAccessibilityElement extends UIKit.UIResponder{
    /**
     * Creates and initializes an accessibility element to represent an item in the specified container.
     * @paramLabel accessibilityContainer
     */
    constructor(accessibilityContainer: any);
    /**
     * The view that contains the accessibility element.
     */
    accessibilityContainer: AnyObject
    /**
     * A Boolean value indicating whether the item is an accessibility element an assistive application can access.
     */
    isAccessibilityElement: Swift.Bool
    /**
     * A string that succinctly identifies the accessibility element.
     */
    accessibilityLabel: Swift.String
    /**
     * A string that briefly describes the result of performing an action on the accessibility element.
     */
    accessibilityHint: Swift.String
    /**
     * A string that represents the current value of the accessibility element.
     */
    accessibilityValue: Swift.String
    /**
     * The frame of the accessibility element, in screen coordinates.
     */
    accessibilityFrame: CoreFoundation.CGRect
    /**
     * The combination of traits that best characterize the accessibility element.
     */
    accessibilityTraits: UIKit.UIAccessibilityTraits
    /**
     * The frame of the accessibility element, in the coordinate space of its container view.
     */
    accessibilityFrameInContainerSpace: CoreFoundation.CGRect
    /**
     * Creates and initializes an accessibility element to represent an item in the specified container.
     */
    constructor();
}