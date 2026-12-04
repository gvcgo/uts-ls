import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIAccessibility{
    /**
     * Identifiers for assistive apps.
     */
    export class AssistiveTechnologyIdentifier{
        /**
         * Creates an assistive app identifier with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The Switch Control accessibility feature.
         */
        static notificationSwitchControl: UIKit.UIAccessibility.AssistiveTechnologyIdentifier
        /**
         * The VoiceOver assistive app.
         */
        static notificationVoiceOver: UIKit.UIAccessibility.AssistiveTechnologyIdentifier
    }
}