import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A command that indicates to start buffering data in preparation for playback.
 */
export class AVDelegatingPlaybackCoordinatorBufferingCommand extends AVFoundation.AVDelegatingPlaybackCoordinatorPlaybackControlCommand{
    /**
     * The rate at which the coordinator expects the current item to play.
     */
    anticipatedPlaybackRate: Swift.Float
    /**
     * The deadline by which the coordinator expects the delegate to complete execution of a command.
     */
    completionDueDate: Foundation.Date
}