import * as ObjectiveC from 'ObjectiveC';
import * as AVKit from 'AVKit';
import * as CoreMedia from 'CoreMedia';

/**
 * A time range in an audiovisual presentation for content with an interstitial designation, such as advertisements or legal notices.
 */
export class AVInterstitialTimeRange extends ObjectiveC.NSObject{
    /**
     * The time range identified as interstitial content.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * Initializes an interstitial time range object with the specified time range.
     */
    constructor();
}