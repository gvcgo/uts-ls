import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An object that reflects the feedback state for the item that your app is currently playing.   
 */
export class MPFeedbackCommand extends MediaPlayer.MPRemoteCommand{
    /**
     * A Boolean value that indicates whether the feedback’s action is on or off.
     */
    isActive: Swift.Bool
    /**
     * A localized string used to describe the context of a command.
     */
    localizedTitle: Swift.String
    /**
     * A shortened version of the string used to describe the context of a command.
     */
    localizedShortTitle: Swift.String
}