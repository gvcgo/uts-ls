import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export namespace ARView{
    /**
     * The available rendering options that you use to selectively disable
 
certain rendering effects.
     */
    export class RenderOptions{
        static disableCameraGrain: RealityKit.ARView.RenderOptions
        static disableAutomaticLighting: RealityKit.ARView.RenderOptions
        static disableGroundingShadows: RealityKit.ARView.RenderOptions
        static disableMotionBlur: RealityKit.ARView.RenderOptions
        static disableDepthOfField: RealityKit.ARView.RenderOptions
        static disableHDR: RealityKit.ARView.RenderOptions
        static disableFaceOcclusions: RealityKit.ARView.RenderOptions
        static disablePersonOcclusion: RealityKit.ARView.RenderOptions
        static disableAREnvironmentLighting: RealityKit.ARView.RenderOptions
        static disableFaceMesh: RealityKit.ARView.RenderOptions
        rawValue: Swift.UInt
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
    }
}