import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An abstract superclass for playback commands.
 */
export class AVDelegatingPlaybackCoordinatorPlaybackControlCommand extends ObjectiveC.NSObject{
    /**
     * The participant that causes the coordinator to issue the command.
     */
    originator: AVFoundation.AVCoordinatedPlaybackParticipant
    /**
     * An item identifier the coordinator issues the command for.
     */
    expectedCurrentItemIdentifier: Swift.String
}