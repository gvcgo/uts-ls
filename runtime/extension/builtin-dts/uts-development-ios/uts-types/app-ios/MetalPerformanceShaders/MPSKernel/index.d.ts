import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A standard interface for Metal Performance Shaders kernels.
 */
export class MPSKernel extends ObjectiveC.NSObject{
    /**
     * The set of options used to run the kernel.
     */
    options: MetalPerformanceShaders.MPSKernelOptions
    /**
     * The device on which the kernel will be used.
     */
    device: Metal.MTLDevice
    /**
     * The string that identifies the kernel.
     */
    label: Swift.String
    /**
     * Initializes a new kernel object.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Makes a copy of this kernel object for a new device.
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSKernel;
    /**
     * Initializes a new kernel object.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a new kernel object.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a new kernel object.
     */
    constructor();
}