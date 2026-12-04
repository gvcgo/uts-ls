import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ActivityKit from 'ActivityKit';

export class ActivityUIDismissalPolicy{
    static default: ActivityKit.ActivityUIDismissalPolicy
    static immediate: ActivityKit.ActivityUIDismissalPolicy
    /**
     * @paramLabel _
     */
    static after(param1: Foundation.Date): ActivityKit.ActivityUIDismissalPolicy;
}