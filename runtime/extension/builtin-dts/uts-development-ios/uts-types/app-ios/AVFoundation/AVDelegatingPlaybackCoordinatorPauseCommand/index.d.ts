import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * A command that indicates to pause playback.
 */
export class AVDelegatingPlaybackCoordinatorPauseCommand extends AVFoundation.AVDelegatingPlaybackCoordinatorPlaybackControlCommand{
    /**
     * A Boolean value that indicates whether the player starts buffering in preparation for a request to begin playback.
     */
    shouldBufferInAnticipationOfPlayback: Swift.Bool
    /**
     * The rate at which the coordinator expects the current item to play.
     */
    anticipatedPlaybackRate: Swift.Float
}