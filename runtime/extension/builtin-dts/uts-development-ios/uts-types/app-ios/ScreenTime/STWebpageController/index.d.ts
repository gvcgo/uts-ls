import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as ScreenTime from 'ScreenTime';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The controller you use to report web usage and block restricted webpages.
 */
export class STWebpageController extends UIKit.UIViewController{
    /**
     * A Boolean that indicates whether the webpage controller is not recording web usage.
     */
    suppressUsageRecording: Swift.Bool
    /**
     * The URL for the webpage.
     */
    url: Foundation.URL
    /**
     * A Boolean that indicates whether there are one or more videos currently playing in the webpage.
     */
    urlIsPlayingVideo: Swift.Bool
    /**
     * A Boolean that indicates whether the webpage is currently displaying a floating picture in picture window.
     */
    urlIsPictureInPicture: Swift.Bool
    /**
     * A Boolean that indicates whether a parent or guardian has blocked the URL.
     */
    urlIsBlocked: Swift.Bool
    /**
     * @paramLabel _
     */
    setBundleIdentifier(param1: Swift.String): void;
    constructor();
}