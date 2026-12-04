import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as AudioToolbox from 'AudioToolbox';

export class ScheduledAudioSlice{
    /**
     * @paramLabel mTimeStamp
     * @paramLabel mCompletionProc
     * @paramLabel mCompletionProcUserData
     * @paramLabel mFlags
     * @paramLabel mReserved
     * @paramLabel mReserved2
     * @paramLabel mNumberFrames
     * @paramLabel mBufferList
     */
    constructor(mTimeStamp: CoreAudioTypes.AudioTimeStamp, mCompletionProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.ScheduledAudioSlice>])=> void, mCompletionProcUserData: Swift.UnsafeMutableRawPointer, mFlags: AudioToolbox.AUScheduledAudioSliceFlags, mReserved: Swift.UInt32, mReserved2: Swift.UnsafeMutableRawPointer, mNumberFrames: Swift.UInt32, mBufferList: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>);
}