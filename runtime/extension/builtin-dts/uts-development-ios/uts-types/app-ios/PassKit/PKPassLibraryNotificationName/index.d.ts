import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * The types of notifications that the pass library posts.
 */
export class PKPassLibraryNotificationName{
    /**
     * Creates a pass library notification name according to the provided string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a pass library notification name according to the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A notification that PassKit posts when the pass library changes.
     */
    static PKPassLibraryDidChange: PassKit.PKPassLibraryNotificationName
    /**
     * A notification that PassKit posts when it adds or removes a pass on a paired remote device.
     */
    static PKPassLibraryRemotePaymentPassesDidChange: PassKit.PKPassLibraryNotificationName
}