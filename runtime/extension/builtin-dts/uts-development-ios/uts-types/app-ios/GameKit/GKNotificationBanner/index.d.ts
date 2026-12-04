import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * A Game Center-style banner that displays a message to the local player.
 */
export class GKNotificationBanner extends ObjectiveC.NSObject{
    /**
     * Displays a banner to the player for a specified period of time.
     * @paramLabel withTitle
     * @paramLabel message
     * @paramLabel completionHandler
     */
    static show(withTitle: Swift.String, message: Swift.String, completionHandler: (param0: void)=> void): void;
    /**
     * Displays a banner to the player for a specified period of time.
     * @paramLabel withTitle
     * @paramLabel message
     */
    static show(withTitle: Swift.String, message: Swift.String): void;
    /**
     * Displays a banner to the player for a specified period of time.
     * @paramLabel withTitle
     * @paramLabel message
     * @paramLabel duration
     * @paramLabel completionHandler
     */
    static show(withTitle: Swift.String, message: Swift.String, duration: Swift.Double, completionHandler: (param0: void)=> void): void;
    /**
     * Displays a banner to the player for a specified period of time.
     * @paramLabel withTitle
     * @paramLabel message
     * @paramLabel duration
     */
    static show(withTitle: Swift.String, message: Swift.String, duration: Swift.Double): void;
    constructor();
}