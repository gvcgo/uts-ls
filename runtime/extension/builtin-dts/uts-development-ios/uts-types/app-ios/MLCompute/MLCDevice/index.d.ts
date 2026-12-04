import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MLCompute from 'MLCompute';

/**
 * An object that represents the CPU or one or more GPUs the framework uses to execute a neural network.
 */
export class MLCDevice extends ObjectiveC.NSObject{
    /**
     * The type you specify when creating the device.
     */
    type: MLCompute.MLCDeviceType
    /**
     * The active device.
     */
    actualDeviceType: MLCompute.MLCDeviceType
    /**
     * An array that contains the specific Metal devices you use to execute neural networks.
     */
    gpuDevices: Metal.MTLDevice[]
    /**
     * Creates a device that uses the CPU.
     */
    static cpu(): MLCDevice;
    /**
     * Creates a device that uses a GPU, if one exists.
     */
    static gpu(): MLCDevice;
    /**
     * Creates a device that uses the Apple Neural Engine, if one exists.
     */
    static ane(): MLCDevice;
    /**
     * Creates a device using the GPUs you specify.
     * @paramLabel type
     */
    constructor(type: MLCompute.MLCDeviceType);
    /**
     * Creates a device using the GPUs you specify.
     * @paramLabel type
     * @paramLabel selectsMultipleComputeDevices
     */
    constructor(type: MLCompute.MLCDeviceType, selectsMultipleComputeDevices: Swift.Bool);
    /**
     * Creates a device using the GPUs you specify.
     * @paramLabel gpuDevices
     */
    constructor(gpuDevices: Metal.MTLDevice[]);
    /**
     * Creates a device using the GPUs you specify.
     */
    constructor();
}