import * as MediaPlayer from 'MediaPlayer';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object that responds to remote command events.
 */
export class MPRemoteCommand extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether a user can interact with the displayed element.
     */
    isEnabled: Swift.Bool
    /**
     * Adds a target object to be called when an event is received.
     * @paramLabel _
     * @paramLabel action
     */
    addTarget(param1: any, action: ObjectiveC.Selector): void;
    /**
     * Removes a target and action from a remote command object.
     * @paramLabel _
     * @paramLabel action
     */
    removeTarget(param1: any, action: ObjectiveC.Selector): void;
    /**
     * Removes a target and action from a remote command object.
     * @paramLabel _
     */
    removeTarget(param1: any): void;
    /**
     * Adds a target object to be called when an event is received.
     * @paramLabel handler
     */
    addTarget(handler: (param0: (MediaPlayer.MPRemoteCommandEvent))=> MediaPlayer.MPRemoteCommandHandlerStatus): any;
}