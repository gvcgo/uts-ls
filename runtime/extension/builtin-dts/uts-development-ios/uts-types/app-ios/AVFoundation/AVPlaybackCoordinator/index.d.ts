import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that coordinates the playback of players in a connected group.
 */
export class AVPlaybackCoordinator extends ObjectiveC.NSObject{
    /**
     * The identifiers of the other participants in a group.
     */
    otherParticipants: AVFoundation.AVCoordinatedPlaybackParticipant[]
    /**
     * The reasons a coordinator is currently unable to participate in a group playback activity.
     */
    suspensionReasons: AVFoundation.AVCoordinatedPlaybackSuspension.Reason[]
    /**
     * Tells the coordinator to stop sending playback commands temporarily when the playback object disconnects from the group activity.
     * @paramLabel for
     */
    beginSuspension(_for: AVFoundation.AVCoordinatedPlaybackSuspension.Reason): AVFoundation.AVCoordinatedPlaybackSuspension;
    /**
     * Returns a time in the current item’s timeline that the coordinator expects to play at the specified host time.
     * @paramLabel atHostTime
     */
    expectedItemTime(atHostTime: CoreMedia.CMTime): CoreMedia.CMTime;
    /**
     * A notification that the coordinator posts when its other participants change.
     */
    static otherParticipantsDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that the coordinator posts when its suspension reasons change.
     */
    static suspensionReasonsDidChangeNotification: Foundation.NSNotification.Name
    /**
     * Sets a limit on the number of partipants that a group may contain before the coordinator stops waiting on suspensions that occur for a particular reason.
     * @paramLabel _
     * @paramLabel forWaitingOutSuspensionsWithReason
     */
    setParticipantLimit(param1: Swift.Int, forWaitingOutSuspensionsWithReason: AVFoundation.AVCoordinatedPlaybackSuspension.Reason): void;
    /**
     * Returns the limit on the number of partipants that a group may contain before the coordinator stops waiting on suspensions that occur for a particular reason.
     * @paramLabel withReason
     */
    participantLimitForWaitingOutSuspensions(withReason: AVFoundation.AVCoordinatedPlaybackSuspension.Reason): Swift.Int;
    /**
     * The reasons that cause a coordinator to suspend playback.
     */
    suspensionReasonsThatTriggerWaiting: AVFoundation.AVCoordinatedPlaybackSuspension.Reason[]
    /**
     * A Boolean value that indicates whether participants mirror the originator’s stop time when they pause.
     */
    pauseSnapsToMediaTimeOfOriginator: Swift.Bool
}