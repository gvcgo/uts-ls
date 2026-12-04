import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for specifying the attributes of a drop request for a text view.
 */
export interface UITextDropRequest<UITextDropRequest> extends NSObjectProtocol{
    /**
     * The text position corresponding to the location of a drop session.
     */
    dropPosition: UIKit.UITextPosition
    /**
     * The text drop proposal offered by the text view.
     */
    suggestedProposal: UIKit.UITextDropProposal
    /**
     * A Boolean value indicating whether the drag and the drop are within the same text view.
     */
    isSameView: Swift.Bool
    /**
     * The drop session for the text view.
     */
    dropSession: UIKit.UIDropSession
}