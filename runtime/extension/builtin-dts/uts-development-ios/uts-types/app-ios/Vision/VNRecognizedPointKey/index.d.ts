import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * The data type for all recognized point keys.
 */
export class VNRecognizedPointKey{
    /**
     * Creates a recognized point key with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The nose.
     */
    static bodyLandmarkKeyNose: Vision.VNRecognizedPointKey
    /**
     * The left eye.
     */
    static bodyLandmarkKeyLeftEye: Vision.VNRecognizedPointKey
    /**
     * The right eye.
     */
    static bodyLandmarkKeyRightEye: Vision.VNRecognizedPointKey
    /**
     * The left ear.
     */
    static bodyLandmarkKeyLeftEar: Vision.VNRecognizedPointKey
    /**
     * The right ear.
     */
    static bodyLandmarkKeyRightEar: Vision.VNRecognizedPointKey
    /**
     * The left shoulder.
     */
    static bodyLandmarkKeyLeftShoulder: Vision.VNRecognizedPointKey
    /**
     * The right shoulder.
     */
    static bodyLandmarkKeyRightShoulder: Vision.VNRecognizedPointKey
    /**
     * The center point of the neck.
     */
    static bodyLandmarkKeyNeck: Vision.VNRecognizedPointKey
    /**
     * The left elbow.
     */
    static bodyLandmarkKeyLeftElbow: Vision.VNRecognizedPointKey
    /**
     * The right elbow.
     */
    static bodyLandmarkKeyRightElbow: Vision.VNRecognizedPointKey
    /**
     * The left wrist.
     */
    static bodyLandmarkKeyLeftWrist: Vision.VNRecognizedPointKey
    /**
     * The right wrist.
     */
    static bodyLandmarkKeyRightWrist: Vision.VNRecognizedPointKey
    /**
     * The left hip.
     */
    static bodyLandmarkKeyLeftHip: Vision.VNRecognizedPointKey
    /**
     * The right hip.
     */
    static bodyLandmarkKeyRightHip: Vision.VNRecognizedPointKey
    /**
     * The center point of the waist.
     */
    static bodyLandmarkKeyRoot: Vision.VNRecognizedPointKey
    /**
     * The left knee.
     */
    static bodyLandmarkKeyLeftKnee: Vision.VNRecognizedPointKey
    /**
     * The right knee.
     */
    static bodyLandmarkKeyRightKnee: Vision.VNRecognizedPointKey
    /**
     * The left ankle.
     */
    static bodyLandmarkKeyLeftAnkle: Vision.VNRecognizedPointKey
    /**
     * The right ankle.
     */
    static bodyLandmarkKeyRightAnkle: Vision.VNRecognizedPointKey
}