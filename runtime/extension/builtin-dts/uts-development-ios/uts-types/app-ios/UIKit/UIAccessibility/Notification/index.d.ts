import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIAccessibility{
    /**
     * An accessibility notification that an app can send.
     */
    export class Notification{
        /**
         * Creates an accessibility notification with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        rawValue: Swift.UInt32
        /**
         * A notification that an app posts when a new view appears that occupies a major portion of the screen.
         */
        static screenChanged: UIKit.UIAccessibility.Notification
        /**
         * A notification that an app posts when the layout of a screen changes.
         */
        static layoutChanged: UIKit.UIAccessibility.Notification
        /**
         * A notification that an app posts when it needs to convey an announcement to the assistive app.
         */
        static announcement: UIKit.UIAccessibility.Notification
        /**
         * A notification that an app posts when a scroll action completes.
         */
        static pageScrolled: UIKit.UIAccessibility.Notification
        /**
         * A notification that pauses an assistive app's operations temporarily.
         */
        static pauseAssistiveTechnology: UIKit.UIAccessibility.Notification
        /**
         * A notification that resumes an assistive app's operations temporarily.
         */
        static resumeAssistiveTechnology: UIKit.UIAccessibility.Notification
    }
}