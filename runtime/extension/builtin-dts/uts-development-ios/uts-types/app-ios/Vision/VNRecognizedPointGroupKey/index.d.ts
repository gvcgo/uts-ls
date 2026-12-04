import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * The data type for all recognized point group keys.
 */
export class VNRecognizedPointGroupKey{
    /**
     * Creates a recognized point key with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A group key identifying the face, which includes the eyes, ears, and nose.
     */
    static bodyLandmarkRegionKeyFace: Vision.VNRecognizedPointGroupKey
    /**
     * A group key identifying the torso, which includes the neck, shoulders, hips, and root.
     */
    static bodyLandmarkRegionKeyTorso: Vision.VNRecognizedPointGroupKey
    /**
     * A group key identifying the landmarks of the left arm.
     */
    static bodyLandmarkRegionKeyLeftArm: Vision.VNRecognizedPointGroupKey
    /**
     * A group key identifying the landmarks of the right arm.
     */
    static bodyLandmarkRegionKeyRightArm: Vision.VNRecognizedPointGroupKey
    /**
     * A group key identifying the landmarks of the left leg.
     */
    static bodyLandmarkRegionKeyLeftLeg: Vision.VNRecognizedPointGroupKey
    /**
     * A group key identifying the landmarks of the right leg.
     */
    static bodyLandmarkRegionKeyRightLeg: Vision.VNRecognizedPointGroupKey
    /**
     * A group key identifying all landmarks.
     */
    static all: Vision.VNRecognizedPointGroupKey
}