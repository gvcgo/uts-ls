export * from "./FeedbackType"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A concrete feedback generator subclass that creates haptics to communicate successes, failures, and warnings.
 */
export class UINotificationFeedbackGenerator extends UIKit.UIFeedbackGenerator{
    /**
     * Triggers notification feedback.
     * @paramLabel _
     */
    notificationOccurred(param1: UIKit.UINotificationFeedbackGenerator.FeedbackType): void;
    constructor();
}