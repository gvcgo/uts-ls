import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * An object that can become focused.
 */
export interface UIFocusItem<UIFocusItem> extends UIFocusEnvironment, NSObjectProtocol{
    /**
     * A Boolean value that indicates whether the item can become focused.
     */
    canBecomeFocused: Swift.Bool
    /**
     * The geometric frame of the item.
     */
    frame: CoreFoundation.CGRect
    /**
     * The visual effect to apply when the item becomes focused.
     */
    focusEffect: UIKit.UIFocusEffect
    /**
     * The importance of the item within a focus group, used by the focus system to determine the group’s primary item.
     */
    focusGroupPriority: UIKit.UIFocusGroupPriority
    /**
     * Indicates if the focus item is transparent, which allows items behind it to become focused.
     */
    isTransparentFocusItem: Swift.Bool
    /**
     * Indicates to the currently focused item that focus movement might occur.
     * @paramLabel _
     */
    didHintFocusMovement<UIFocusItem>(param1: UIKit.UIFocusMovementHint): void;
    /**
     * A Boolean value that indicates whether the item is currently focused.
     */
    isFocused: Swift.Bool
}