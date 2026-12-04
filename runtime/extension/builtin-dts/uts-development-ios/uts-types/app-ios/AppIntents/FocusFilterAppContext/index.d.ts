import * as AppIntents from 'AppIntents';
import * as Foundation from 'Foundation';

export class FocusFilterAppContext{
    notificationFilterPredicate: Foundation.NSPredicate
    /**
     * @paramLabel notificationFilterPredicate
     */
    constructor(notificationFilterPredicate: Foundation.NSPredicate);
}