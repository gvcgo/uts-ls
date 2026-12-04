import * as CoreFoundation from 'CoreFoundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A GPU-based image processing routine used to create custom Core Image filters.
 */
export class CIKernel extends ObjectiveC.NSObject{
    /**
     * Creates and returns and array of  
 objects.
     * @paramLabel source
     */
    static makeKernels(source: Swift.String): CoreImage.CIKernel[];
    /**
     * @paramLabel withMetalString
     */
    static kernels(withMetalString: Swift.String): CoreImage.CIKernel[];
    /**
     * Creates a single kernel object using a Metal Shading Language kernel function with optional pixel format.
     * @paramLabel source
     */
    constructor(source: Swift.String);
    /**
     * Creates a single kernel object using a Metal Shading Language kernel function with optional pixel format.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data);
    /**
     * Creates a single kernel object using a Metal Shading Language kernel function with optional pixel format.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     * @paramLabel outputPixelFormat
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data, outputPixelFormat: CoreImage.CIFormat);
    /**
     * @paramLabel fromMetalLibraryData
     */
    static kernelNames(fromMetalLibraryData: Foundation.Data): Swift.String[];
    /**
     * The name of the kernel routine.
     */
    name: Swift.String
    /**
     * Sets the selector Core Image uses to query the region of interest for image processing with the kernel.
     * @paramLabel _
     */
    setROISelector(param1: ObjectiveC.Selector): void;
    /**
     * Creates a new image using the kernel and specified arguments.
     * @paramLabel extent
     * @paramLabel roiCallback
     * @paramLabel arguments
     */
    apply(extent: CoreFoundation.CGRect, roiCallback: (param0: [Swift.Int32, CoreFoundation.CGRect])=> CoreFoundation.CGRect, arguments: any[]): CoreImage.CIImage;
    /**
     * Creates a single kernel object using a Metal Shading Language kernel function with optional pixel format.
     */
    constructor();
}