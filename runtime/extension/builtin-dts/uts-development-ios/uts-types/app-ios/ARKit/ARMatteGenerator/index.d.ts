export * from "./Resolution"

import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as ARKit from 'ARKit';

/**
 * An object that creates matte textures you use to occlude your app's virtual content with people, that ARKit recognizes in the camera feed.  
 */
export class ARMatteGenerator extends ObjectiveC.NSObject{
    /**
     * Creates an AR matte generator. 
     * @paramLabel device
     * @paramLabel matteResolution
     */
    constructor(device: Metal.MTLDevice, matteResolution: ARKit.ARMatteGenerator.Resolution);
    /**
     * Generates alpha matte at either full resolution or half the resolution of the captured image.
     * @paramLabel from
     * @paramLabel commandBuffer
     */
    generateMatte(from: ARKit.ARFrame, commandBuffer: Metal.MTLCommandBuffer): Metal.MTLTexture;
    /**
     * Generates dilated depth at the resolution of the segmentation stencil.
     * @paramLabel from
     * @paramLabel commandBuffer
     */
    generateDilatedDepth(from: ARKit.ARFrame, commandBuffer: Metal.MTLCommandBuffer): Metal.MTLTexture;
}