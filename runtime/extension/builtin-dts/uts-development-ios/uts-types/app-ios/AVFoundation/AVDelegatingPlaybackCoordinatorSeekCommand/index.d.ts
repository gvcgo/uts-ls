import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A command that indicates to seek to a new time in the item timeline.
 */
export class AVDelegatingPlaybackCoordinatorSeekCommand extends AVFoundation.AVDelegatingPlaybackCoordinatorPlaybackControlCommand{
    /**
     * The time to seek to in the item timeline.
     */
    itemTime: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether the player starts buffering in anticipation of a request to begin playback.
     */
    shouldBufferInAnticipationOfPlayback: Swift.Bool
    /**
     * The rate at which the coordinator expects playback to resume.
     */
    anticipatedPlaybackRate: Swift.Float
    /**
     * The deadline by which the coordinator expects the delegate to handle the command.
     */
    completionDueDate: Foundation.Date
}