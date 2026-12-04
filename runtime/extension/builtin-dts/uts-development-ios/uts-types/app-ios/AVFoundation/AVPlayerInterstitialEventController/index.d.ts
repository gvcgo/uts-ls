import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that schedules interstitial events for items played by the primary player.
 */
export class AVPlayerInterstitialEventController extends AVFoundation.AVPlayerInterstitialEventMonitor{
    /**
     * Creates an event controller with a player item.
     * @paramLabel primaryPlayer
     */
    constructor(primaryPlayer: AVFoundation.AVPlayer);
    /**
     * The current schedule of interstitial events.
     */
    events: 
    /**
     * Cancels the playback of all currently playing and scheduled interstitial events, and resumes playback of primary content.
     * @paramLabel withResumptionOffset
     */
    cancelCurrentEvent(withResumptionOffset: CoreMedia.CMTime): void;
    /**
     * Creates an event controller with a player item.
     */
    constructor();
}