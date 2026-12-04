import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARConfiguration{
    /**
     * Options that enable ARKit to detect the shape of the physical environment.
     */
    export class SceneReconstruction{
        /**
         * Initializes a scene-reconstruction object.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A polygonal mesh approximation of the physical environment.
         */
        static mesh: ARKit.ARConfiguration.SceneReconstruction
        /**
         * An approximate shape of the physical environment, including classification of the real-world objects within it.
         */
        static meshWithClassification: ARKit.ARConfiguration.SceneReconstruction
    }
}