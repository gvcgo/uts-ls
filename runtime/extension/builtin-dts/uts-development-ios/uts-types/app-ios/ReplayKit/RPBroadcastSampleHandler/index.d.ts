import * as ObjectiveC from 'ObjectiveC';
import * as ReplayKit from 'ReplayKit';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that processes buffer objects as received from ReplayKit.
 */
export class RPBroadcastSampleHandler extends ReplayKit.RPBroadcastHandler{
    /**
     * Perform any required actions after starting a live broadcast. 
     * @paramLabel withSetupInfo
     */
    broadcastStarted(withSetupInfo: ): void;
    /**
     * Perform any required actions after a live broadcast is paused.
     */
    broadcastPaused(): void;
    /**
     * Perform any required actions after a live broadcast is resumed.
     */
    broadcastResumed(): void;
    /**
     * Perform any required actions after a live broadcast is finished.
     */
    broadcastFinished(): void;
    /**
     * Perform any required actions after starting a live broadcast.
     * @paramLabel withApplicationInfo
     */
    broadcastAnnotated(withApplicationInfo: ): void;
    /**
     * Processes video and audio data as it becomes available during a live broadcast.
     * @paramLabel _
     * @paramLabel with
     */
    processSampleBuffer(param1: CoreMedia.CMSampleBuffer, _with: ReplayKit.RPSampleBufferType): void;
    /**
     * Stops the broadcast and passes an error back to the broadcasting app.
     * @paramLabel _
     */
    finishBroadcastWithError(param1: Error): void;
    constructor();
}