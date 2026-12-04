import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A GPU-based image processing routine that processes only the geometry information in an image, used to create custom Core Image filters.
 */
export class CIWarpKernel extends CoreImage.CIKernel{
    /**
     * Creates a warp kernel object from the specified kernel source code.
     * @paramLabel source
     */
    constructor(source: Swift.String);
    /**
     * Creates a new image using the kernel and the specified input image and arguments.
     * @paramLabel extent
     * @paramLabel roiCallback
     * @paramLabel image
     * @paramLabel arguments
     */
    apply(extent: CoreFoundation.CGRect, roiCallback: (param0: [Swift.Int32, CoreFoundation.CGRect])=> CoreFoundation.CGRect, image: CoreImage.CIImage, arguments: any[]): CoreImage.CIImage;
    /**
     * Creates a warp kernel object from the specified kernel source code.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data);
    /**
     * Creates a warp kernel object from the specified kernel source code.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     * @paramLabel outputPixelFormat
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data, outputPixelFormat: CoreImage.CIFormat);
    /**
     * Creates a warp kernel object from the specified kernel source code.
     */
    constructor();
}