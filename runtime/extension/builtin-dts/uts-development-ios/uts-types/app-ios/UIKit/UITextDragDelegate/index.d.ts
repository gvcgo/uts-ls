import * as UIKit from 'UIKit';

/**
 * The interface for customizing the behavior of a drag activity for a text view.
 */
export interface UITextDragDelegate<UITextDragDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for the preview to show during the lift animation that happens when a user begins to drag an item from a text view.
     * @paramLabel _
     * @paramLabel itemsForDrag
     */
    textDraggableView<UITextDragDelegate>(param1: UIKit.UIView, itemsForDrag: UIKit.UITextDragRequest): UIKit.UIDragItem[];
    /**
     * Asks the delegate for the preview to show during the lift animation that happens when a user begins to drag an item from a text view.
     * @paramLabel _
     * @paramLabel dragPreviewForLiftingItem
     * @paramLabel session
     */
    textDraggableView<UITextDragDelegate>(param1: UIKit.UIView, dragPreviewForLiftingItem: UIKit.UIDragItem, session: UIKit.UIDragSession): UIKit.UITargetedDragPreview;
    /**
     * Asks the delegate for the preview to show during the lift animation that happens when a user begins to drag an item from a text view.
     * @paramLabel _
     * @paramLabel willAnimateLiftWith
     * @paramLabel session
     */
    textDraggableView<UITextDragDelegate>(param1: UIKit.UIView, willAnimateLiftWith: UIKit.UIDragAnimating, session: UIKit.UIDragSession): void;
    /**
     * Asks the delegate for the preview to show during the lift animation that happens when a user begins to drag an item from a text view.
     * @paramLabel _
     * @paramLabel dragSessionWillBegin
     */
    textDraggableView<UITextDragDelegate>(param1: UIKit.UIView, dragSessionWillBegin: UIKit.UIDragSession): void;
    /**
     * Asks the delegate for the preview to show during the lift animation that happens when a user begins to drag an item from a text view.
     * @paramLabel _
     * @paramLabel dragSessionDidEnd
     * @paramLabel with
     */
    textDraggableView<UITextDragDelegate>(param1: UIKit.UIView, dragSessionDidEnd: UIKit.UIDragSession, _with: UIKit.UIDropOperation): void;
}