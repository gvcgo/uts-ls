import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Optional arguments used to set the behavior of a resource.
 */
export class MTLResourceOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A write-combined CPU cache mode that is optimized for resources that the CPU writes into, but never reads.
     */
    static cpuCacheModeWriteCombined: Metal.MTLResourceOptions
    /**
     * The resource is stored in system memory and is accessible to both the CPU and the GPU.
     */
    static storageModeShared: Metal.MTLResourceOptions
    /**
     * The resource can be accessed only by the GPU.
     */
    static storageModePrivate: Metal.MTLResourceOptions
    /**
     * The resource’s contents can be accessed only by the GPU and only exist temporarily during a render pass.
     */
    static storageModeMemoryless: Metal.MTLResourceOptions
    /**
     * An option specifying that the app must prevent hazards when modifying this object's contents.
     */
    static hazardTrackingModeUntracked: Metal.MTLResourceOptions
    /**
     * An option specifying that Metal prevents hazards when modifying this object's contents.
     */
    static hazardTrackingModeTracked: Metal.MTLResourceOptions
    /**
     * This constant was deprecated in iOS 9.0 and macOS 10.11.
     */
    static optionCPUCacheModeWriteCombined: Metal.MTLResourceOptions
}