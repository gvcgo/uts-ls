export * from "./SceneUnderstanding"
export * from "./Reverb"
export * from "./ImageBasedLight"
export * from "./Background"

import * as RealityKit from 'RealityKit';

export namespace ARView{
    /**
     * A description of background, lighting, and acoustic properties for a
 
view’s content.
     */
    export class Environment{
        sceneUnderstanding: RealityKit.ARView.Environment.SceneUnderstanding
        background: RealityKit.ARView.Environment.Background
        lighting: RealityKit.ARView.Environment.ImageBasedLight
        reverb: RealityKit.ARView.Environment.Reverb
        /**
         * @paramLabel background
         * @paramLabel lighting
         * @paramLabel reverb
         */
        constructor(background: RealityKit.ARView.Environment.Background, lighting: RealityKit.ARView.Environment.ImageBasedLight, reverb: RealityKit.ARView.Environment.Reverb);
    }
}