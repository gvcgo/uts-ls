import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * A structure for defining a display timestamp.
 */
export class CVTimeStamp{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel videoTimeScale
     * @paramLabel videoTime
     * @paramLabel hostTime
     * @paramLabel rateScalar
     * @paramLabel videoRefreshPeriod
     * @paramLabel smpteTime
     * @paramLabel flags
     * @paramLabel reserved
     */
    constructor(version: Swift.UInt32, videoTimeScale: Swift.Int32, videoTime: Swift.Int64, hostTime: Swift.UInt64, rateScalar: Swift.Double, videoRefreshPeriod: Swift.Int64, smpteTime: CoreVideo.CVSMPTETime, flags: Swift.UInt64, reserved: Swift.UInt64);
}