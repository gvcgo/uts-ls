import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as ARKit from 'ARKit';

/**
 * An anchor for a known image that ARKit detects in the physical environment. 
 */
export class ARImageAnchor extends ARKit.ARAnchor{
    /**
     * The detected image referenced by the image anchor.
     */
    referenceImage: ARKit.ARReferenceImage
    /**
     * A factor between the initial size and the estimated physical size.
     */
    estimatedScaleFactor: CoreGraphics.CGFloat
}