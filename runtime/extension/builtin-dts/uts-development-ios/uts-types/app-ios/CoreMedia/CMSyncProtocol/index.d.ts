import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * A type that provides behavior for syncing time.
 */
export interface CMSyncProtocol{
    /**
     * @paramLabel relativeTo
     */
    rate<CMSyncProtocol, T>(relativeTo: T): Swift.Double;
    /**
     * @paramLabel relativeTo
     */
    rateAndAnchorTime<CMSyncProtocol, T>(relativeTo: T): [Swift.Double, CoreMedia.CMTime, CoreMedia.CMTime];
    /**
     * @paramLabel _
     * @paramLabel to
     */
    convertTime<CMSyncProtocol, T>(param1: CoreMedia.CMTime, to: T): CoreMedia.CMTime;
    /**
     * @paramLabel relativeTo
     */
    mightDrift<CMSyncProtocol, T>(relativeTo: T): Swift.Bool;
    /**
     * The current time.
     */
    time: CoreMedia.CMTime
}