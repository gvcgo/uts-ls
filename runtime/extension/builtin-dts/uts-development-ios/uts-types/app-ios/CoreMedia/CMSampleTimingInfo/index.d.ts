import * as CoreMedia from 'CoreMedia';

/**
 * A collection of timing information for a sample in a sample buffer.
 */
export class CMSampleTimingInfo{
    constructor();
    /**
     * @paramLabel duration
     * @paramLabel presentationTimeStamp
     * @paramLabel decodeTimeStamp
     */
    constructor(duration: CoreMedia.CMTime, presentationTimeStamp: CoreMedia.CMTime, decodeTimeStamp: CoreMedia.CMTime);
    static invalid: CoreMedia.CMSampleTimingInfo
}