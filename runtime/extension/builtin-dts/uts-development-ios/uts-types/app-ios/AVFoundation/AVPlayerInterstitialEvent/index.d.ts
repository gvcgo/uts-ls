export * from "./Cue"
export * from "./Restrictions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that provides instructions for how a player presents interstitial content.
 */
export class AVPlayerInterstitialEvent extends ObjectiveC.NSObject{
    /**
     * Creates an interstitial event, with user-defined attributes, for the specified date.
     * @paramLabel primaryItem
     * @paramLabel time
     */
    constructor(primaryItem: AVFoundation.AVPlayerItem, time: CoreMedia.CMTime);
    /**
     * Creates an interstitial event, with user-defined attributes, for the specified date.
     * @paramLabel primaryItem
     * @paramLabel date
     */
    constructor(primaryItem: AVFoundation.AVPlayerItem, date: Foundation.Date);
    /**
     * The player item that represents the primary content.
     */
    primaryItem: AVFoundation.AVPlayerItem
    /**
     * An identifier for the event.
     */
    identifier: Swift.String
    /**
     * A time within the timeline of the primary content that playback of interstitial content begins.
     */
    time: CoreMedia.CMTime
    /**
     * A date within the date range of the primary content that playback of interstitial content begins.
     */
    date: Foundation.Date
    /**
     * An array of player item configurations to use as templates for player items that play interstitial content.
     */
    templateItems: AVFoundation.AVPlayerItem[]
    /**
     * The restrictions the event imposes on the playback of interstitial content.
     */
    restrictions: AVFoundation.AVPlayerInterstitialEvent.Restrictions
    /**
     * A time offset at which playback of primary content resumes after interstitial content finishes.
     */
    resumptionOffset: CoreMedia.CMTime
    /**
     * The time offset at which playback of the interstitial ends.
     */
    playoutLimit: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether the start time of interstitial playback should snap to a segment boundary of the primary asset.
     */
    alignsStartWithPrimarySegmentBoundary: Swift.Bool
    /**
     * A Boolean value that indicates whether the resumption time of primary playback should snap to a segment boundary of the primary asset.
     */
    alignsResumptionWithPrimarySegmentBoundary: Swift.Bool
    /**
     * A cue to schedule interstitial event playback at a predefined position during primary playback.
     */
    cue: AVFoundation.AVPlayerInterstitialEvent.Cue
    /**
     * A Boolean value that indicates whether to schedule this event one time only and suppress subsequent replay.
     */
    willPlayOnce: Swift.Bool
    /**
     * Attributes of the event that the vendor or app defines.
     */
    userDefinedAttributes: 
    /**
     * Creates an interstitial event, with user-defined attributes, for the specified date.
     * @paramLabel primaryItem
     * @paramLabel identifier
     * @paramLabel time
     * @paramLabel templateItems
     * @paramLabel restrictions
     * @paramLabel resumptionOffset
     * @paramLabel playoutLimit
     * @paramLabel userDefinedAttributes
     */
    constructor(primaryItem: AVFoundation.AVPlayerItem, identifier: Swift.String, time: CoreMedia.CMTime, templateItems: AVFoundation.AVPlayerItem[], restrictions: AVFoundation.AVPlayerInterstitialEvent.Restrictions, resumptionOffset: CoreMedia.CMTime, playoutLimit: CoreMedia.CMTime, userDefinedAttributes: );
    /**
     * Creates an interstitial event, with user-defined attributes, for the specified date.
     * @paramLabel primaryItem
     * @paramLabel identifier
     * @paramLabel date
     * @paramLabel templateItems
     * @paramLabel restrictions
     * @paramLabel resumptionOffset
     * @paramLabel playoutLimit
     * @paramLabel userDefinedAttributes
     */
    constructor(primaryItem: AVFoundation.AVPlayerItem, identifier: Swift.String, date: Foundation.Date, templateItems: AVFoundation.AVPlayerItem[], restrictions: AVFoundation.AVPlayerInterstitialEvent.Restrictions, resumptionOffset: CoreMedia.CMTime, playoutLimit: CoreMedia.CMTime, userDefinedAttributes: );
}