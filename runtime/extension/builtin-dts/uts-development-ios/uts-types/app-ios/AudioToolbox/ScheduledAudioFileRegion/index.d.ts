import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as AudioToolbox from 'AudioToolbox';

export class ScheduledAudioFileRegion{
    /**
     * @paramLabel mTimeStamp
     * @paramLabel mCompletionProc
     * @paramLabel mCompletionProcUserData
     * @paramLabel mAudioFile
     * @paramLabel mLoopCount
     * @paramLabel mStartFrame
     * @paramLabel mFramesToPlay
     */
    constructor(mTimeStamp: CoreAudioTypes.AudioTimeStamp, mCompletionProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.ScheduledAudioFileRegion>, Swift.Int32])=> void, mCompletionProcUserData: Swift.UnsafeMutableRawPointer, mAudioFile: Swift.OpaquePointer, mLoopCount: Swift.UInt32, mStartFrame: Swift.Int64, mFramesToPlay: Swift.UInt32);
}