import * as UIKit from 'UIKit';

/**
 * The interface for configuring a text view’s drop behavior.
 */
export interface UITextDropDelegate<UITextDropDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel willBecomeEditableForDrop
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, willBecomeEditableForDrop: UIKit.UITextDropRequest): UIKit.UITextDropEditability;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel proposalForDrop
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, proposalForDrop: UIKit.UITextDropRequest): UIKit.UITextDropProposal;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel willPerformDrop
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, willPerformDrop: UIKit.UITextDropRequest): void;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel previewForDroppingAllItemsWithDefault
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, previewForDroppingAllItemsWithDefault: UIKit.UITargetedDragPreview): UIKit.UITargetedDragPreview;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel dropSessionDidEnter
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, dropSessionDidEnter: UIKit.UIDropSession): void;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel dropSessionDidUpdate
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, dropSessionDidUpdate: UIKit.UIDropSession): void;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel dropSessionDidExit
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, dropSessionDidExit: UIKit.UIDropSession): void;
    /**
     * Asks the delegate for the preview to show during the drop animation.
     * @paramLabel _
     * @paramLabel dropSessionDidEnd
     */
    textDroppableView<UITextDropDelegate>(param1: UIKit.UIView, dropSessionDidEnd: UIKit.UIDropSession): void;
}