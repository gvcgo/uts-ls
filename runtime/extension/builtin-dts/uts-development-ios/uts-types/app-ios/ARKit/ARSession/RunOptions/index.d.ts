import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARSession{
    /**
     * Options for transitioning an AR session's current state when you change its configuration.
     */
    export class RunOptions{
        /**
         * Creates a run options.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option to reset the device's position from the session's previous run.
         */
        static resetTracking: ARKit.ARSession.RunOptions
        /**
         * An option to remove any anchor objects associated with the session's previous run.
         */
        static removeExistingAnchors: ARKit.ARSession.RunOptions
        /**
         * An option to stop all active tracked raycasts.
         */
        static stopTrackedRaycasts: ARKit.ARSession.RunOptions
        /**
         * An option to reset the scene mesh.
         */
        static resetSceneReconstruction: ARKit.ARSession.RunOptions
    }
}