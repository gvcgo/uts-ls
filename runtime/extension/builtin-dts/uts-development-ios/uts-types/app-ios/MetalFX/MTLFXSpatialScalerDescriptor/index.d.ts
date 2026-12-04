import * as ObjectiveC from 'ObjectiveC';
import * as MetalFX from 'MetalFX';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export class MTLFXSpatialScalerDescriptor extends ObjectiveC.NSObject{
    colorTextureFormat: Metal.MTLPixelFormat
    outputTextureFormat: Metal.MTLPixelFormat
    inputWidth: Swift.Int
    inputHeight: Swift.Int
    outputWidth: Swift.Int
    outputHeight: Swift.Int
    colorProcessingMode: MetalFX.MTLFXSpatialScalerColorProcessingMode
    /**
     * @paramLabel device
     */
    makeSpatialScaler(device: Metal.MTLDevice): MetalFX.MTLFXSpatialScaler;
    /**
     * @paramLabel _
     */
    static supportsDevice(param1: Metal.MTLDevice): Swift.Bool;
    constructor();
}