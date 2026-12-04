import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for describing the attributes of a drag activity originating in a text view.
 */
export interface UITextDragRequest<UITextDragRequest> extends NSObjectProtocol{
    /**
     * A range of text associated with a drag item in an active drag session that originated in a text view.
     */
    dragRange: UIKit.UITextRange
    /**
     * An array of drag items that the system provides when the text drag delegate doesn’t provide custom drag items.
     */
    suggestedItems: UIKit.UIDragItem[]
    /**
     * The array of drag items present in a drag session.
     */
    existingItems: UIKit.UIDragItem[]
    /**
     * A Boolean value indicating whether text is selected for dragging.
     */
    isSelected: Swift.Bool
    /**
     * The active drag session.
     */
    dragSession: UIKit.UIDragSession
}