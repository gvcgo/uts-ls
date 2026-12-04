import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * An interface that enables the setting of a Metal device for unarchived objects.
 */
export interface MPSDeviceProvider<MPSDeviceProvider>{
    mpsMTLDevice<MPSDeviceProvider>(): Metal.MTLDevice;
}