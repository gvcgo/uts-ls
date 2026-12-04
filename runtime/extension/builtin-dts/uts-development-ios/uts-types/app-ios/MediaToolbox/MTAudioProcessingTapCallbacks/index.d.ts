import * as Swift from 'Swift';
import * as MediaToolbox from 'MediaToolbox';

export class MTAudioProcessingTapCallbacks{
    /**
     * @paramLabel version
     * @paramLabel clientInfo
     * @paramLabel init
     * @paramLabel finalize
     * @paramLabel prepare
     * @paramLabel unprepare
     * @paramLabel process
     */
    constructor(version: Swift.Int32, clientInfo: Swift.UnsafeMutableRawPointer, init: (param0: [MediaToolbox.MTAudioProcessingTap, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer])=> void, finalize: (param0: (MediaToolbox.MTAudioProcessingTap))=> void, prepare: (param0: [MediaToolbox.MTAudioProcessingTap, Swift.Int, Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>])=> void, unprepare: (param0: (MediaToolbox.MTAudioProcessingTap))=> void, process: (param0: [MediaToolbox.MTAudioProcessingTap, Swift.Int, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, Swift.UnsafeMutablePointer<Swift.Int>, Swift.UnsafeMutablePointer<Swift.UInt32>])=> void);
}