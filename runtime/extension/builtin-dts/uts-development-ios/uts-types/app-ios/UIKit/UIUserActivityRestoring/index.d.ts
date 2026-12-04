import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * The protocol you adopt to restore an object’s state from a user activity.
 */
export interface UIUserActivityRestoring<UIUserActivityRestoring> extends NSObjectProtocol{
    /**
     * Restores the state necessary to continue the specified user activity.
     * @paramLabel _
     */
    restoreUserActivityState<UIUserActivityRestoring>(param1: Foundation.NSUserActivity): void;
}