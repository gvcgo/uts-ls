export * from "./Reason"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a temporary suspension of coordinated playback.
 */
export class AVCoordinatedPlaybackSuspension extends ObjectiveC.NSObject{
    /**
     * The reason for the suspension.
     */
    reason: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
    /**
     * The time the suspension begins.
     */
    beginDate: Foundation.Date
    /**
     * Ends a suspension and proposes a new playback time to the group.
     */
    end(): void;
    /**
     * Ends a suspension and proposes a new playback time to the group.
     * @paramLabel proposingNewTime
     */
    end(proposingNewTime: CoreMedia.CMTime): void;
}