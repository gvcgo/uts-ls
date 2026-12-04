import * as Swift from 'Swift';
import * as simd from 'simd';
import * as Metal from 'Metal';
import * as RealityKit from 'RealityKit';

export namespace ARView{
    /**
     * An object the framework uses to pass data to a postprocess callback.
     */
    export class PostProcessContext{
        /**
         * Creates a new context object.
         * @paramLabel _
         * @paramLabel _
         * @paramLabel _
         * @paramLabel _
         * @paramLabel _
         * @paramLabel _
         * @paramLabel _
         */
        constructor(param1: Metal.MTLDevice, param2: Metal.MTLCommandBuffer, param3: Metal.MTLTexture, param4: Metal.MTLTexture, param5: Metal.MTLTexture, param6: simd.simd_float4x4, param7: Swift.Double);
        /**
         * The Metal device where the scene renders.
         */
        device: Metal.MTLDevice
        /**
         * The Metal command buffer for encoding the frame.
         */
        commandBuffer: Metal.MTLCommandBuffer
        /**
         * The rendered frame buffer.
         */
        sourceColorTexture: Metal.MTLTexture
        /**
         * The frame’s depth buffer.
         */
        sourceDepthTexture: Metal.MTLTexture
        /**
         * The output texture where the postprocess callback writes the
 
modified frame buffer.
         */
        targetColorTexture: Metal.MTLTexture
        /**
         * The projection matrix used to render the frame.
         */
        projection: simd.simd_float4x4
        /**
         * The scene’s elapsed time.
         */
        time: Swift.Double
    }
}