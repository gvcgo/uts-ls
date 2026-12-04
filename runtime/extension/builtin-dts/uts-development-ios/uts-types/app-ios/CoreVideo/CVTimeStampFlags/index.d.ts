import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

export class CVTimeStampFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt64);
    rawValue: Swift.UInt64
    /**
     * The value in the video time field is valid.
     */
    static videoTimeValid: CoreVideo.CVTimeStampFlags
    /**
     * The value in the host time field is valid. 
     */
    static hostTimeValid: CoreVideo.CVTimeStampFlags
    /**
     * The value in the SMPTE time field is valid. 
     */
    static smpteTimeValid: CoreVideo.CVTimeStampFlags
    /**
     * The value in the video refresh period field is valid. 
     */
    static videoRefreshPeriodValid: CoreVideo.CVTimeStampFlags
    /**
     * The value in the rate scalar field is valid. 
     */
    static rateScalarValid: CoreVideo.CVTimeStampFlags
    /**
     * The timestamp represents the top lines of an interlaced image. 
     */
    static topField: CoreVideo.CVTimeStampFlags
    /**
     * The timestamp represents the bottom lines of an interlaced image. 
     */
    static bottomField: CoreVideo.CVTimeStampFlags
    /**
     * A convenience constant indicating that both the video time and host time fields are valid. 
     */
    static videoHostTimeValid: CoreVideo.CVTimeStampFlags
    /**
     * A convenience constant indicating that the timestamp is for an interlaced image. 
     */
    static isInterlaced: CoreVideo.CVTimeStampFlags
}