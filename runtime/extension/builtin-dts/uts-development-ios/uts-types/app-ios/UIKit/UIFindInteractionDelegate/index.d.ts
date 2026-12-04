import * as UIKit from 'UIKit';

/**
 * A delegate object that provides a session object to manage the search state for a find interaction and receives notifications of search session lifetimes.
 */
export interface UIFindInteractionDelegate<UIFindInteractionDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when the interaction is about to dismiss the find panel.
     * @paramLabel _
     * @paramLabel sessionFor
     */
    findInteraction<UIFindInteractionDelegate>(param1: UIKit.UIFindInteraction, sessionFor: UIKit.UIView): UIKit.UIFindSession;
    /**
     * Informs the delegate when the interaction is about to dismiss the find panel.
     * @paramLabel _
     * @paramLabel didBegin
     */
    findInteraction<UIFindInteractionDelegate>(param1: UIKit.UIFindInteraction, didBegin: UIKit.UIFindSession): void;
    /**
     * Informs the delegate when the interaction is about to dismiss the find panel.
     * @paramLabel _
     * @paramLabel didEnd
     */
    findInteraction<UIFindInteractionDelegate>(param1: UIKit.UIFindInteraction, didEnd: UIKit.UIFindSession): void;
}