import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A description of a command sent by an external media player.
 */
export class MPRemoteCommandEvent extends ObjectiveC.NSObject{
    /**
     * The command that sent the event.
     */
    command: MediaPlayer.MPRemoteCommand
    /**
     * The time the event occurred.
     */
    timestamp: Swift.Double
    constructor();
}