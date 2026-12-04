import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * An object that describes the locations of a body’s joints in the camera feed.
 */
export class ARSkeleton2D extends ARKit.ARSkeleton{
    /**
     * The joint landmarks in normalized coordinates.
     */
    jointLandmarks: Swift.SIMD2<Swift.Float>[]
    /**
     * Returns the location of a joint with a given name.
     * @paramLabel for
     */
    landmark(_for: ARKit.ARSkeleton.JointName): Swift.SIMD2<Swift.Float>;
}