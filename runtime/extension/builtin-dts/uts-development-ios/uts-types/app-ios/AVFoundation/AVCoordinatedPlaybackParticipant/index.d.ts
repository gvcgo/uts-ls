import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a participant in a coordinated playback session.
 */
export class AVCoordinatedPlaybackParticipant extends ObjectiveC.NSObject{
    /**
     * The reasons a participant isn’t currently participating in coordinated playback.
     */
    suspensionReasons: AVFoundation.AVCoordinatedPlaybackSuspension.Reason[]
    /**
     * A Boolean value that indicates whether the participant is ready to start coordinated playback.
     */
    isReadyToPlay: Swift.Bool
    /**
     * A unique identifier for the participant.
     */
    identifier: Foundation.UUID
    constructor();
}