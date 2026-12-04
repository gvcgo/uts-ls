import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARConfiguration{
    /**
     * Types of optional frame features you can enable in your app. 
     */
    export class FrameSemantics{
        /**
         * Creates a frame semantics feature. 
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option that indicates that people occlude your app's virtual content. 
         */
        static personSegmentation: ARKit.ARConfiguration.FrameSemantics
        /**
         * An option that indicates that people occlude your app's virtual content depending on depth. 
         */
        static personSegmentationWithDepth: ARKit.ARConfiguration.FrameSemantics
        /**
         * An option that indicates that 2D body detection is enabled.
         */
        static bodyDetection: ARKit.ARConfiguration.FrameSemantics
        /**
         * An option that provides the distance from the device to real-world objects viewed through the camera. 
         */
        static sceneDepth: ARKit.ARConfiguration.FrameSemantics
        /**
         * An option that provides the distance from the device to real-world objects, averaged across several frames. 
         */
        static smoothedSceneDepth: ARKit.ARConfiguration.FrameSemantics
    }
}