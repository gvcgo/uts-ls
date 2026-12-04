import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ScreenTime from 'ScreenTime';

/**
 * The object you use to delete web-usage data.
 */
export class STWebHistory extends ObjectiveC.NSObject{
    /**
     * Creates a web history instance to delete web-usage data associated to the bundle identifier you specify.
     * @paramLabel bundleIdentifier
     */
    constructor(bundleIdentifier: Swift.String);
    /**
     * Deletes all the web history for the URL you specify.
     * @paramLabel for
     */
    deleteHistory(_for: Foundation.URL): void;
    /**
     * Deletes all the web history for the URL you specify.
     * @paramLabel during
     */
    deleteHistory(during: Foundation.DateInterval): void;
    /**
     * Deletes all web history associated with the bundle identifier you specified during initialization.
     */
    deleteAllHistory(): void;
    /**
     * Creates a web history instance to delete web-usage data associated to the bundle identifier you specify.
     */
    constructor();
}