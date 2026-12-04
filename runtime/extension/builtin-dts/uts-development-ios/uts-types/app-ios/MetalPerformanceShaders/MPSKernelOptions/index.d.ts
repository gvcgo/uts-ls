import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The options used when creating a kernel.
 */
export class MPSKernelOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The default option for the kernel. Kernels created with this option will not skip any API validation and will not use reduced precision.
     */
    static none: MetalPerformanceShaders.MPSKernelOptions
    /**
     * A property that directs the kernel to perform or skip argument validation.
     */
    static skipAPIValidation: MetalPerformanceShaders.MPSKernelOptions
    /**
     * When possible, kernels use a higher-precision data representation internally than the destination storage format to avoid excessive accumulation of computational rounding error in the result. This option advises the kernel that the destination storage format already has too much precision for what is ultimately required downstream, and the kernel may use reduced precision internally when it determines that a less precise result would yield better performance. When enabled, the performance win is often small and the precision of the result may vary by hardware and OS.
     */
    static allowReducedPrecision: MetalPerformanceShaders.MPSKernelOptions
    /**
     * Some kernels may automatically split up their work internally into multiple tiles. This improves performance on larger textures and reduces the amount of memory needed by the framework for temporary storage. However, if you are using your own tiling scheme to achieve similar results, your tile sizes and the framework’s choice of tile sizes may interfere with one another, causing the framework to subdivide your tiles for its own use inefficiently. Use this option to force the framework to process your data tile as a single chunk.
     */
    static disableInternalTiling: MetalPerformanceShaders.MPSKernelOptions
    /**
     * Enabling this option will cause various kernel 
 methods to call the 
 and 
 methods. The debug string will be drawn from the kernel’s 
 property, if available, or the name of the class otherwise.
     */
    static insertDebugGroups: MetalPerformanceShaders.MPSKernelOptions
    static verbose: MetalPerformanceShaders.MPSKernelOptions
}