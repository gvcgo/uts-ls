import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for configuring and controlling a drag interaction.
 */
export interface UIDragInteractionDelegate<UIDragInteractionDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel itemsForBeginning
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, itemsForBeginning: UIKit.UIDragSession): UIKit.UIDragItem[];
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel previewForLifting
     * @paramLabel session
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, previewForLifting: UIKit.UIDragItem, session: UIKit.UIDragSession): UIKit.UITargetedDragPreview;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel willAnimateLiftWith
     * @paramLabel session
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, willAnimateLiftWith: UIKit.UIDragAnimating, session: UIKit.UIDragSession): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel sessionWillBegin
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, sessionWillBegin: UIKit.UIDragSession): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel sessionAllowsMoveOperation
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, sessionAllowsMoveOperation: UIKit.UIDragSession): Swift.Bool;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel sessionIsRestrictedToDraggingApplication
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, sessionIsRestrictedToDraggingApplication: UIKit.UIDragSession): Swift.Bool;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel prefersFullSizePreviewsFor
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, prefersFullSizePreviewsFor: UIKit.UIDragSession): Swift.Bool;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel sessionDidMove
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, sessionDidMove: UIKit.UIDragSession): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel session
     * @paramLabel willEndWith
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, session: UIKit.UIDragSession, willEndWith: UIKit.UIDropOperation): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel session
     * @paramLabel didEndWith
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, session: UIKit.UIDragSession, didEndWith: UIKit.UIDropOperation): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel sessionDidTransferItems
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, sessionDidTransferItems: UIKit.UIDragSession): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel itemsForAddingTo
     * @paramLabel withTouchAt
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, itemsForAddingTo: UIKit.UIDragSession, withTouchAt: CoreFoundation.CGPoint): UIKit.UIDragItem[];
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel sessionForAddingItems
     * @paramLabel withTouchAt
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, sessionForAddingItems: UIKit.UIDragSession[], withTouchAt: CoreFoundation.CGPoint): UIKit.UIDragSession;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel session
     * @paramLabel willAdd
     * @paramLabel for
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, session: UIKit.UIDragSession, willAdd: UIKit.UIDragItem[], _for: UIKit.UIDragInteraction): void;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel previewForCancelling
     * @paramLabel withDefault
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, previewForCancelling: UIKit.UIDragItem, withDefault: UIKit.UITargetedDragPreview): UIKit.UITargetedDragPreview;
    /**
     * Asks the delegate whether the session allows the move operation.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel willAnimateCancelWith
     */
    dragInteraction<UIDragInteractionDelegate>(param1: UIKit.UIDragInteraction, item: UIKit.UIDragItem, willAnimateCancelWith: UIKit.UIDragAnimating): void;
}