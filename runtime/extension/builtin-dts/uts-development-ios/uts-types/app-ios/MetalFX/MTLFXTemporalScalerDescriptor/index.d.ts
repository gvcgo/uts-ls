import * as ObjectiveC from 'ObjectiveC';
import * as MetalFX from 'MetalFX';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export class MTLFXTemporalScalerDescriptor extends ObjectiveC.NSObject{
    colorTextureFormat: Metal.MTLPixelFormat
    depthTextureFormat: Metal.MTLPixelFormat
    motionTextureFormat: Metal.MTLPixelFormat
    outputTextureFormat: Metal.MTLPixelFormat
    inputWidth: Swift.Int
    inputHeight: Swift.Int
    outputWidth: Swift.Int
    outputHeight: Swift.Int
    isAutoExposureEnabled: Swift.Bool
    isInputContentPropertiesEnabled: Swift.Bool
    inputContentMinScale: Swift.Float
    inputContentMaxScale: Swift.Float
    /**
     * @paramLabel device
     */
    makeTemporalScaler(device: Metal.MTLDevice): MetalFX.MTLFXTemporalScaler;
    /**
     * @paramLabel _
     */
    static supportsDevice(param1: Metal.MTLDevice): Swift.Bool;
    constructor();
}