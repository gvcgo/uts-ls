import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The interface for configuring and controlling a drop interaction.
 */
export interface UIDropInteractionDelegate<UIDropInteractionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel canHandle
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, canHandle: UIKit.UIDropSession): Swift.Bool;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel sessionDidEnter
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, sessionDidEnter: UIKit.UIDropSession): void;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel sessionDidUpdate
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, sessionDidUpdate: UIKit.UIDropSession): UIKit.UIDropProposal;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel sessionDidExit
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, sessionDidExit: UIKit.UIDropSession): void;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel performDrop
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, performDrop: UIKit.UIDropSession): void;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel concludeDrop
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, concludeDrop: UIKit.UIDropSession): void;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel sessionDidEnd
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, sessionDidEnd: UIKit.UIDropSession): void;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel previewForDropping
     * @paramLabel withDefault
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, previewForDropping: UIKit.UIDragItem, withDefault: UIKit.UITargetedDragPreview): UIKit.UITargetedDragPreview;
    /**
     * Tells the delegate the drop activity and its related animations have finished.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel willAnimateDropWith
     */
    dropInteraction<UIDropInteractionDelegate>(param1: UIKit.UIDropInteraction, item: UIKit.UIDragItem, willAnimateDropWith: UIKit.UIDragAnimating): void;
}