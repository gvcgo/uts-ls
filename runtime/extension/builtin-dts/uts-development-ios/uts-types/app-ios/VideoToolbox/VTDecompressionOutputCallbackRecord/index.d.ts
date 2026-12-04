import * as CoreMedia from 'CoreMedia';
import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

export class VTDecompressionOutputCallbackRecord{
    constructor();
    /**
     * @paramLabel decompressionOutputCallback
     * @paramLabel decompressionOutputRefCon
     */
    constructor(decompressionOutputCallback: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.Int32, VideoToolbox.VTDecodeInfoFlags, CoreVideo.CVBuffer, CoreMedia.CMTime, CoreMedia.CMTime])=> void, decompressionOutputRefCon: Swift.UnsafeMutableRawPointer);
}