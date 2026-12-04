import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Contains information about the number of valid frames in a file and where they begin and end.
 */
export class AudioFilePacketTableInfo{
    constructor();
    /**
     * @paramLabel mNumberValidFrames
     * @paramLabel mPrimingFrames
     * @paramLabel mRemainderFrames
     */
    constructor(mNumberValidFrames: Swift.Int64, mPrimingFrames: Swift.Int32, mRemainderFrames: Swift.Int32);
}