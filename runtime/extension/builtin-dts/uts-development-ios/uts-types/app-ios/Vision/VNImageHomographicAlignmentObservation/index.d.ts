import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as simd from 'simd';

/**
 * An object that represents a perspective warp transformation.
 */
export class VNImageHomographicAlignmentObservation extends Vision.VNImageAlignmentObservation{
    /**
     * The warp transform matrix to morph the floating image into the reference image.
     */
    warpTransform: simd.simd_float3x3
    constructor();
}