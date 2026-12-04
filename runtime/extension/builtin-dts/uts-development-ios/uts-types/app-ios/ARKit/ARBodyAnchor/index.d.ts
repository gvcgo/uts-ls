import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as ARKit from 'ARKit';

/**
 * An anchor that tracks the position and movement of a human body in the rear-facing camera. 
 */
export class ARBodyAnchor extends ARKit.ARAnchor{
    /**
     * The tracked body in 3D.
     */
    skeleton: ARKit.ARSkeleton3D
    /**
     * A factor that relates the body's default height with the height ARKit estimates at runtime.
     */
    estimatedScaleFactor: CoreGraphics.CGFloat
}