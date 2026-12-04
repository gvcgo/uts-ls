import * as Darwin from 'Darwin';
import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * A structure for holding information that describes a custom extended pixel fill algorithm. 
 */
export class CVFillExtendedPixelsCallBackData{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel fillCallBack
     * @paramLabel refCon
     */
    constructor(version: Swift.Int, fillCallBack: (param0: [CoreVideo.CVBuffer, Swift.UnsafeMutableRawPointer])=> Darwin.DarwinBoolean, refCon: Swift.UnsafeMutableRawPointer);
}