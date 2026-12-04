import * as Swift from 'Swift';
import * as ExposureNotification from 'ExposureNotification';

/**
 * Activities that occur while the app isn’t running.
 */
export class ENActivityFlags{
    /**
     * Initialize the structure.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * This property is reserved.
     */
    static reserved1: ExposureNotification.ENActivityFlags
    /**
     * This property is reserved.
     */
    static reserved2: ExposureNotification.ENActivityFlags
    /**
     * The property that specifies launching the app in the background for periodic operation in iOS 12.5.
     */
    static periodicRun: ExposureNotification.ENActivityFlags
    /**
     * The property that specifies launching the app in the foreground to display preauthorized key-release information.
     */
    static preAuthorizedKeyReleaseNotificationTapped: ExposureNotification.ENActivityFlags
}