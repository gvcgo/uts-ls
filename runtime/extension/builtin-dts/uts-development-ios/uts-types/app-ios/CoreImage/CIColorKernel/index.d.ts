import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A GPU-based image processing routine that processes only the color information in images, used to create custom Core Image filters.
 */
export class CIColorKernel extends CoreImage.CIKernel{
    /**
     * Creates a color kernel object from the specified kernel source code.
     * @paramLabel source
     */
    constructor(source: Swift.String);
    /**
     * Creates a new image using the kernel and specified arguments.
     * @paramLabel extent
     * @paramLabel arguments
     */
    apply(extent: CoreFoundation.CGRect, arguments: any[]): CoreImage.CIImage;
    /**
     * Creates a color kernel object from the specified kernel source code.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data);
    /**
     * Creates a color kernel object from the specified kernel source code.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     * @paramLabel outputPixelFormat
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data, outputPixelFormat: CoreImage.CIFormat);
    /**
     * Creates a color kernel object from the specified kernel source code.
     */
    constructor();
}