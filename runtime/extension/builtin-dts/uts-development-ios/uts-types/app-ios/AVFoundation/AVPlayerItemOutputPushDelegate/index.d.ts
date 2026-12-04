import * as AVFoundation from 'AVFoundation';

/**
 * A protocol that defines the methods to implement to respond to changes in the media data sequence.
 */
export interface AVPlayerItemOutputPushDelegate<AVPlayerItemOutputPushDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate whether the current output sequence was flushed.
     * @paramLabel _
     */
    outputSequenceWasFlushed<AVPlayerItemOutputPushDelegate>(param1: AVFoundation.AVPlayerItemOutput): void;
}