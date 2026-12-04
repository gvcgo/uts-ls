import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * A collection of facial features that a request detects.
 */
export class VNFaceLandmarks2D extends Vision.VNFaceLandmarks{
    /**
     * The region containing all face landmark points.
     */
    allPoints: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that trace the face contour from the left cheek, over the chin, to the right cheek.
     */
    faceContour: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that outline the left eye.
     */
    leftEye: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that outline the right eye.
     */
    rightEye: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that trace the left eyebrow.
     */
    leftEyebrow: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that trace the right eyebrow.
     */
    rightEyebrow: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that outline the nose.
     */
    nose: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that trace the center crest of the nose.
     */
    noseCrest: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that trace a vertical line down the center of the face.
     */
    medianLine: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that outline the outside of the lips.
     */
    outerLips: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing points that outline the space between the lips.
     */
    innerLips: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing the point where the left pupil is located.
     */
    leftPupil: Vision.VNFaceLandmarkRegion2D
    /**
     * The region containing the point where the right pupil is located.
     */
    rightPupil: Vision.VNFaceLandmarkRegion2D
}