import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A playback coordinator subclass that coordinates the playback of custom player objects in a connected group.
 */
export class AVDelegatingPlaybackCoordinator extends AVFoundation.AVPlaybackCoordinator{
    /**
     * Creates a playback coordinator for a custom playback object.
     * @paramLabel playbackControlDelegate
     */
    constructor(playbackControlDelegate: AVFoundation.AVPlaybackCoordinatorPlaybackControlDelegate);
    /**
     * The delegate object for the playback coordinator.
     */
    playbackControlDelegate: AVFoundation.AVPlaybackCoordinatorPlaybackControlDelegate
    /**
     * Coordinates a rate change across all participants, waiting for others to become ready, if necessary.
     * @paramLabel to
     * @paramLabel options
     */
    coordinateRateChange(to: Swift.Float, options: AVFoundation.AVDelegatingPlaybackCoordinatorRateChangeOptions): void;
    /**
     * Coordinates a seek to the specified time for all connected participants.
     * @paramLabel to
     * @paramLabel options
     */
    coordinateSeek(to: CoreMedia.CMTime, options: AVFoundation.AVDelegatingPlaybackCoordinatorSeekOptions): void;
    /**
     * Tells the coordinator to transition to a new item.
     * @paramLabel withIdentifier
     * @paramLabel proposingInitialTimingBasedOn
     */
    transitionToItem(withIdentifier: Swift.String, proposingInitialTimingBasedOn: CoreMedia.CMTimebase): void;
    /**
     * An identifier of the current item.
     */
    currentItemIdentifier: Swift.String
    /**
     * Tells the coordinator to reissue current play state commands to synchronize the current item to the state of other participants.
     */
    reapplyCurrentItemStateToPlaybackControlDelegate(): void;
}