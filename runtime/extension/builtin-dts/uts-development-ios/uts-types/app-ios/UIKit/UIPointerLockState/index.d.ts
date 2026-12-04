import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that contains information about a scene’s pointer lock state.
 */
export class UIPointerLockState extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the pointer is locked.
     */
    isLocked: Swift.Bool
    /**
     * A notification that posts when the value of the locked state for a scene changes.
     */
    static didChangeNotification: Foundation.NSNotification.Name
    /**
     * A key that reflects the new locked state.
     */
    static sceneUserInfoKey: Swift.String
}