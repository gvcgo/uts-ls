export * from "./Classification"
export * from "./Alignment"

import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * An anchor for a 2D planar surface that ARKit detects in the physical environment.
 */
export class ARPlaneAnchor extends ARKit.ARAnchor{
    /**
     * A Boolean value that indicates whether plane classification is available on the current device.
     */
    static isClassificationSupported: Swift.Bool
    /**
     * The general orientation of the detected plane with respect to gravity.
     */
    alignment: ARKit.ARPlaneAnchor.Alignment
    /**
     * The center point of the plane relative to its anchor position.
     */
    center: Swift.SIMD3<Swift.Float>
    /**
     * The estimated width and length of the detected plane.
     */
    extent: Swift.SIMD3<Swift.Float>
    /**
     * The estimated width, length, and y-axis rotation of the detected plane.
     */
    planeExtent: ARKit.ARPlaneExtent
    /**
     * A coarse triangle mesh representing the general shape of the detected plane. 
     */
    geometry: ARKit.ARPlaneGeometry
    /**
     * A general characterization of what kind of real-world surface the plane anchor represents.
     */
    classification: ARKit.ARPlaneAnchor.Classification
}