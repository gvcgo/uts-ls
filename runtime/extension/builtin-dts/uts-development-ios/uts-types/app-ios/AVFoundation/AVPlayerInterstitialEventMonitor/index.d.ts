import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that monitors the scheduling and progress of interstitial events.
 */
export class AVPlayerInterstitialEventMonitor extends ObjectiveC.NSObject{
    /**
     * Creates an observer with a player item.
     * @paramLabel primaryPlayer
     */
    constructor(primaryPlayer: AVFoundation.AVPlayer);
    /**
     * An object that plays primary content.
     */
    primaryPlayer: AVFoundation.AVPlayer
    /**
     * An object that plays interstitial content.
     */
    interstitialPlayer: AVFoundation.AVQueuePlayer
    /**
     * The schedule of interstitial events.
     */
    events: AVFoundation.AVPlayerInterstitialEvent[]
    /**
     * The current interstitial event.
     */
    currentEvent: AVFoundation.AVPlayerInterstitialEvent
    /**
     * Creates an observer with a player item.
     */
    constructor();
    /**
     * A notification the system posts when the monitor’s schedule of interstitial events changes.
     */
    static eventsDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when the monitor’s current interstitial event changes.
     */
    static currentEventDidChangeNotification: Foundation.NSNotification.Name
}