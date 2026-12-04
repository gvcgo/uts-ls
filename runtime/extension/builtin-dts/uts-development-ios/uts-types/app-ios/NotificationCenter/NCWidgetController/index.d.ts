import * as ObjectiveC from 'ObjectiveC';
import * as NotificationCenter from 'NotificationCenter';
import * as Swift from 'Swift';

/**
 * An object used to specify whether a Today widget has content to display.
 */
export class NCWidgetController extends ObjectiveC.NSObject{
    /**
     * Sets whether the specified widget has content to display.
     * @paramLabel _
     * @paramLabel forWidgetWithBundleIdentifier
     */
    setHasContent(param1: Swift.Bool, forWidgetWithBundleIdentifier: Swift.String): void;
    constructor();
}