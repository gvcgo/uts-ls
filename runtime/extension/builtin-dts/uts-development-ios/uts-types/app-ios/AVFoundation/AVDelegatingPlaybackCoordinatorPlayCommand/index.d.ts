import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * A command that indicates to play at a specific rate and time.
 */
export class AVDelegatingPlaybackCoordinatorPlayCommand extends AVFoundation.AVDelegatingPlaybackCoordinatorPlaybackControlCommand{
    /**
     * A rate to use when starting playback.
     */
    rate: Swift.Float
    /**
     * A time in the item timeline to use to begin playback.
     */
    itemTime: CoreMedia.CMTime
    /**
     * A host clock time to use to begin playback.
     */
    hostClockTime: CoreMedia.CMTime
}