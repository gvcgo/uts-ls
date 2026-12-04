import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export namespace ARView{
    /**
     * Options for drawing overlay content in a scene that can aid in
 
debugging.
     */
    export class DebugOptions{
        rawValue: Swift.Int
        static none: RealityKit.ARView.DebugOptions
        static showPhysics: RealityKit.ARView.DebugOptions
        static showStatistics: RealityKit.ARView.DebugOptions
        static showWorldOrigin: RealityKit.ARView.DebugOptions
        static showAnchorOrigins: RealityKit.ARView.DebugOptions
        static showAnchorGeometry: RealityKit.ARView.DebugOptions
        static showFeaturePoints: RealityKit.ARView.DebugOptions
        static showSceneUnderstanding: RealityKit.ARView.DebugOptions
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}