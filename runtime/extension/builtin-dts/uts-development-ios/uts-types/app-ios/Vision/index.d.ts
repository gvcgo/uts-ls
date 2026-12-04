export * from "./VNVideoProcessor"
export * from "./VNVideoProcessingOption"
export * from "./VNVector"
export * from "./VNTranslationalImageRegistrationRequest"
export * from "./VNTrajectoryObservation"
export * from "./VNTrackingRequest"
export * from "./VNTrackRectangleRequest"
export * from "./VNTrackObjectRequest"
export * from "./VNTextObservation"
export * from "./VNTargetedImageRequest"
export * from "./VNStatefulRequest"
export * from "./VNSequenceRequestHandler"
export * from "./VNSaliencyImageObservation"
export * from "./VNRequestTrackingLevel"
export * from "./VNRequestTextRecognitionLevel"
export * from "./VNRequestRevisionProviding"
export * from "./VNRequestProgressProviding"
export * from "./VNRequestFaceLandmarksConstellation"
export * from "./VNRequest"
export * from "./VNRectangleObservation"
export * from "./VNRecognizedTextObservation"
export * from "./VNRecognizedText"
export * from "./VNRecognizedPointsObservation"
export * from "./VNRecognizedPointKey"
export * from "./VNRecognizedPointGroupKey"
export * from "./VNRecognizedPoint"
export * from "./VNRecognizedObjectObservation"
export * from "./VNRecognizeTextRequest"
export * from "./VNRecognizeAnimalsRequest"
export * from "./VNPointsClassification"
export * from "./VNPoint"
export * from "./VNPixelBufferObservation"
export * from "./VNObservation"
export * from "./VNImageTranslationAlignmentObservation"
export * from "./VNImageRequestHandler"
export * from "./VNImageRegistrationRequest"
export * from "./VNImageOption"
export * from "./VNImageHomographicAlignmentObservation"
export * from "./VNImageCropAndScaleOption"
export * from "./VNImageBasedRequest"
export * from "./VNImageAlignmentObservation"
export * from "./VNHumanObservation"
export * from "./VNHumanHandPoseObservation"
export * from "./VNHumanBodyPoseObservation"
export * from "./VNHorizonObservation"
export * from "./VNHomographicImageRegistrationRequest"
export * from "./VNGeometryUtils"
export * from "./VNGeneratePersonSegmentationRequest"
export * from "./VNGenerateOpticalFlowRequest"
export * from "./VNGenerateObjectnessBasedSaliencyImageRequest"
export * from "./VNGenerateImageFeaturePrintRequest"
export * from "./VNGenerateAttentionBasedSaliencyImageRequest"
export * from "./VNFeaturePrintObservation"
export * from "./VNFaceObservationAccepting"
export * from "./VNFaceObservation"
export * from "./VNFaceLandmarks2D"
export * from "./VNFaceLandmarks"
export * from "./VNFaceLandmarkRegion2D"
export * from "./VNFaceLandmarkRegion"
export * from "./VNErrorCode"
export * from "./VNElementType"
export * from "./VNDetectedPoint"
export * from "./VNDetectedObjectObservation"
export * from "./VNDetectTrajectoriesRequest"
export * from "./VNDetectTextRectanglesRequest"
export * from "./VNDetectRectanglesRequest"
export * from "./VNDetectHumanRectanglesRequest"
export * from "./VNDetectHumanHandPoseRequest"
export * from "./VNDetectHumanBodyPoseRequest"
export * from "./VNDetectHorizonRequest"
export * from "./VNDetectFaceRectanglesRequest"
export * from "./VNDetectFaceLandmarksRequest"
export * from "./VNDetectFaceCaptureQualityRequest"
export * from "./VNDetectDocumentSegmentationRequest"
export * from "./VNDetectContoursRequest"
export * from "./VNDetectBarcodesRequest"
export * from "./VNCoreMLRequest"
export * from "./VNCoreMLModel"
export * from "./VNCoreMLFeatureValueObservation"
export * from "./VNContoursObservation"
export * from "./VNContour"
export * from "./VNClassifyImageRequest"
export * from "./VNClassificationObservation"
export * from "./VNCircle"
export * from "./VNChirality"
export * from "./VNBarcodeSymbology"
export * from "./VNBarcodeObservation"
export * from "./VNAnimalIdentifier"

import * as CoreFoundation from 'CoreFoundation';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

export var VNClassifyImageRequestRevision1: Swift.Int
export var VNCoreMLRequestRevision1: Swift.Int
export var VNDetectBarcodesRequestRevision1: Swift.Int
export var VNDetectBarcodesRequestRevision2: Swift.Int
export var VNDetectBarcodesRequestRevision3: Swift.Int
export var VNDetectContourRequestRevision1: Swift.Int
export var VNDetectDocumentSegmentationRequestRevision1: Swift.Int
export var VNDetectFaceCaptureQualityRequestRevision1: Swift.Int
export var VNDetectFaceCaptureQualityRequestRevision2: Swift.Int
export var VNDetectFaceLandmarksRequestRevision1: Swift.Int
export var VNDetectFaceLandmarksRequestRevision2: Swift.Int
export var VNDetectFaceLandmarksRequestRevision3: Swift.Int
export var VNDetectFaceRectanglesRequestRevision1: Swift.Int
export var VNDetectFaceRectanglesRequestRevision2: Swift.Int
export var VNDetectFaceRectanglesRequestRevision3: Swift.Int
export var VNDetectHorizonRequestRevision1: Swift.Int
export var VNDetectHumanBodyPoseRequestRevision1: Swift.Int
export var VNDetectHumanHandPoseRequestRevision1: Swift.Int
export var VNDetectHumanRectanglesRequestRevision1: Swift.Int
export var VNDetectHumanRectanglesRequestRevision2: Swift.Int
export var VNDetectRectanglesRequestRevision1: Swift.Int
export var VNDetectTextRectanglesRequestRevision1: Swift.Int
export var VNDetectTrajectoriesRequestRevision1: Swift.Int
/**
 * @paramLabel _
 */
export function VNElementTypeSize(param1: Vision.VNElementType): Swift.Int;
export var VNErrorDomain: Swift.String
export var VNGenerateAttentionBasedSaliencyImageRequestRevision1: Swift.Int
export var VNGenerateImageFeaturePrintRequestRevision1: Swift.Int
export var VNGenerateObjectnessBasedSaliencyImageRequestRevision1: Swift.Int
export var VNGenerateOpticalFlowRequestRevision1: Swift.Int
export var VNGenerateOpticalFlowRequestRevision2: Swift.Int
export var VNGeneratePersonSegmentationRequestRevision1: Swift.Int
export var VNHomographicImageRegistrationRequestRevision1: Swift.Int
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNImagePointForFaceLandmarkPoint(param1: Swift.SIMD2<Swift.Float>, param2: CoreFoundation.CGRect, param3: Swift.Int, param4: Swift.Int): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNImagePointForNormalizedPoint(param1: CoreFoundation.CGPoint, param2: Swift.Int, param3: Swift.Int): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNImagePointForNormalizedPointUsingRegionOfInterest(param1: CoreFoundation.CGPoint, param2: Swift.Int, param3: Swift.Int, param4: CoreFoundation.CGRect): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNImageRectForNormalizedRect(param1: CoreFoundation.CGRect, param2: Swift.Int, param3: Swift.Int): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNImageRectForNormalizedRectUsingRegionOfInterest(param1: CoreFoundation.CGRect, param2: Swift.Int, param3: Swift.Int, param4: CoreFoundation.CGRect): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNNormalizedFaceBoundingBoxPointForLandmarkPoint(param1: Swift.SIMD2<Swift.Float>, param2: CoreFoundation.CGRect, param3: Swift.Int, param4: Swift.Int): CoreFoundation.CGPoint;
export var VNNormalizedIdentityRect: CoreFoundation.CGRect
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNNormalizedPointForImagePoint(param1: CoreFoundation.CGPoint, param2: Swift.Int, param3: Swift.Int): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNNormalizedPointForImagePointUsingRegionOfInterest(param1: CoreFoundation.CGPoint, param2: Swift.Int, param3: Swift.Int, param4: CoreFoundation.CGRect): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNNormalizedRectForImageRect(param1: CoreFoundation.CGRect, param2: Swift.Int, param3: Swift.Int): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VNNormalizedRectForImageRectUsingRegionOfInterest(param1: CoreFoundation.CGRect, param2: Swift.Int, param3: Swift.Int, param4: CoreFoundation.CGRect): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function VNNormalizedRectIsIdentityRect(param1: CoreFoundation.CGRect): Swift.Bool;
export var VNRecognizeAnimalsRequestRevision1: Swift.Int
export var VNRecognizeAnimalsRequestRevision2: Swift.Int
export var VNRecognizeTextRequestRevision1: Swift.Int
export var VNRecognizeTextRequestRevision2: Swift.Int
export var VNRecognizeTextRequestRevision3: Swift.Int
export var VNRequestRevisionUnspecified: Swift.Int
export var VNTrackObjectRequestRevision1: Swift.Int
export var VNTrackObjectRequestRevision2: Swift.Int
export var VNTrackRectangleRequestRevision1: Swift.Int
export var VNTranslationalImageRegistrationRequestRevision1: Swift.Int
export var VNVisionVersionNumber: Swift.Double