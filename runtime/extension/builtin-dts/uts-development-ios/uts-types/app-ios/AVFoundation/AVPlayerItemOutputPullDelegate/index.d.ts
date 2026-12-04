import * as AVFoundation from 'AVFoundation';

/**
 * Methods you can implement to respond to pixel buffer changes.
 */
export interface AVPlayerItemOutputPullDelegate<AVPlayerItemOutputPullDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that new samples are about to arrive.
     * @paramLabel _
     */
    outputMediaDataWillChange<AVPlayerItemOutputPullDelegate>(param1: AVFoundation.AVPlayerItemOutput): void;
    /**
     * Tells the delegate that a new sample sequence is commencing.
     * @paramLabel _
     */
    outputSequenceWasFlushed<AVPlayerItemOutputPullDelegate>(param1: AVFoundation.AVPlayerItemOutput): void;
}