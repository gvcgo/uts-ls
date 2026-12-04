export * from "./SCNWrapMode"
export * from "./SCNView"
export * from "./SCNVector4"
export * from "./SCNVector3"
export * from "./SCNTube"
export * from "./SCNTransparencyMode"
export * from "./SCNTransformConstraint"
export * from "./SCNTransaction"
export * from "./SCNTorus"
export * from "./SCNTimingFunction"
export * from "./SCNText"
export * from "./SCNTessellationSmoothingMode"
export * from "./SCNTechniqueSupport"
export * from "./SCNTechnique"
export * from "./SCNSphere"
export * from "./SCNSliderConstraint"
export * from "./SCNSkinner"
export * from "./SCNShape"
export * from "./SCNShadowMode"
export * from "./SCNShaderModifierEntryPoint"
export * from "./SCNShadable"
export * from "./SCNSceneSourceStatus"
export * from "./SCNSceneSource"
export * from "./SCNSceneRendererDelegate"
export * from "./SCNSceneRenderer"
export * from "./SCNSceneExportDelegate"
export * from "./SCNScene"
export * from "./SCNReplicatorConstraint"
export * from "./SCNRenderingAPI"
export * from "./SCNRenderer"
export * from "./SCNReferenceNode"
export * from "./SCNReferenceLoadingPolicy"
export * from "./SCNPyramid"
export * from "./SCNProgramDelegate"
export * from "./SCNProgram"
export * from "./SCNPlane"
export * from "./SCNPhysicsWorld"
export * from "./SCNPhysicsVehicleWheel"
export * from "./SCNPhysicsVehicle"
export * from "./SCNPhysicsSliderJoint"
export * from "./SCNPhysicsShape"
export * from "./SCNPhysicsHingeJoint"
export * from "./SCNPhysicsFieldScope"
export * from "./SCNPhysicsField"
export * from "./SCNPhysicsContactDelegate"
export * from "./SCNPhysicsContact"
export * from "./SCNPhysicsConeTwistJoint"
export * from "./SCNPhysicsCollisionCategory"
export * from "./SCNPhysicsBodyType"
export * from "./SCNPhysicsBody"
export * from "./SCNPhysicsBehavior"
export * from "./SCNPhysicsBallSocketJoint"
export * from "./SCNParticleSystem"
export * from "./SCNParticleSortingMode"
export * from "./SCNParticlePropertyController"
export * from "./SCNParticleOrientationMode"
export * from "./SCNParticleModifierStage"
export * from "./SCNParticleInputMode"
export * from "./SCNParticleImageSequenceAnimationMode"
export * from "./SCNParticleEvent"
export * from "./SCNParticleBlendMode"
export * from "./SCNParticleBirthLocation"
export * from "./SCNParticleBirthDirection"
export * from "./SCNNodeRendererDelegate"
export * from "./SCNNodeFocusBehavior"
export * from "./SCNNode"
export * from "./SCNMovabilityHint"
export * from "./SCNMorpherCalculationMode"
export * from "./SCNMorpher"
export * from "./SCNMatrix4"
export * from "./SCNMaterialProperty"
export * from "./SCNMaterial"
export * from "./SCNLookAtConstraint"
export * from "./SCNLightProbeUpdateType"
export * from "./SCNLightProbeType"
export * from "./SCNLightAreaType"
export * from "./SCNLight"
export * from "./SCNLevelOfDetail"
export * from "./SCNInteractionMode"
export * from "./SCNIKConstraint"
export * from "./SCNHitTestSearchMode"
export * from "./SCNHitTestResult"
export * from "./SCNHitTestOption"
export * from "./SCNGeometryTessellator"
export * from "./SCNGeometrySource"
export * from "./SCNGeometryPrimitiveType"
export * from "./SCNGeometryElement"
export * from "./SCNGeometry"
export * from "./SCNFloor"
export * from "./SCNFilterMode"
export * from "./SCNFillMode"
export * from "./SCNDistanceConstraint"
export * from "./SCNDebugOptions"
export * from "./SCNCylinder"
export * from "./SCNCullMode"
export * from "./SCNConstraint"
export * from "./SCNCone"
export * from "./SCNColorMask"
export * from "./SCNChamferMode"
export * from "./SCNCapsule"
export * from "./SCNCameraProjectionDirection"
export * from "./SCNCameraControllerDelegate"
export * from "./SCNCameraController"
export * from "./SCNCameraControlConfiguration"
export * from "./SCNCamera"
export * from "./SCNBufferStream"
export * from "./SCNBufferFrequency"
export * from "./SCNBox"
export * from "./SCNBoundingVolume"
export * from "./SCNBlendMode"
export * from "./SCNBillboardConstraint"
export * from "./SCNBillboardAxis"
export * from "./SCNAvoidOccluderConstraintDelegate"
export * from "./SCNAvoidOccluderConstraint"
export * from "./SCNAudioSource"
export * from "./SCNAudioPlayer"
export * from "./SCNAntialiasingMode"
export * from "./SCNAnimationProtocol"
export * from "./SCNAnimationPlayer"
export * from "./SCNAnimationEvent"
export * from "./SCNAnimation"
export * from "./SCNAnimatable"
export * from "./SCNActionable"
export * from "./SCNActionTimingMode"
export * from "./SCNAction"
export * from "./SCNAccelerationConstraint"

import * as GLKit from 'GLKit';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

export var SCNConsistencyElementIDErrorKey: Swift.String
export var SCNConsistencyElementTypeErrorKey: Swift.String
export var SCNConsistencyInvalidArgumentError: Swift.Int
export var SCNConsistencyInvalidCountError: Swift.Int
export var SCNConsistencyInvalidURIError: Swift.Int
export var SCNConsistencyLineNumberErrorKey: Swift.String
export var SCNConsistencyMissingAttributeError: Swift.Int
export var SCNConsistencyMissingElementError: Swift.Int
export var SCNConsistencyXMLSchemaValidationError: Swift.Int
export var SCNDetailedErrorsKey: Swift.String
export var SCNErrorDomain: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4EqualToMatrix4(param1: SceneKit.SCNMatrix4, param2: SceneKit.SCNMatrix4): Swift.Bool;
/**
 * @paramLabel _
 */
export function SCNMatrix4FromGLKMatrix4(param1: GLKit._GLKMatrix4): SceneKit.SCNMatrix4;
export var SCNMatrix4Identity: SceneKit.SCNMatrix4
/**
 * @paramLabel _
 */
export function SCNMatrix4Invert(param1: SceneKit.SCNMatrix4): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 */
export function SCNMatrix4IsIdentity(param1: SceneKit.SCNMatrix4): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4MakeRotation(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4MakeScale(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4MakeTranslation(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4Mult(param1: SceneKit.SCNMatrix4, param2: SceneKit.SCNMatrix4): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4Rotate(param1: SceneKit.SCNMatrix4, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4Scale(param1: SceneKit.SCNMatrix4, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): SceneKit.SCNMatrix4;
/**
 * @paramLabel _
 */
export function SCNMatrix4ToGLKMatrix4(param1: SceneKit.SCNMatrix4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNMatrix4Translate(param1: SceneKit.SCNMatrix4, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): SceneKit.SCNMatrix4;
export var SCNModelTransform: Swift.String
export var SCNModelViewProjectionTransform: Swift.String
export var SCNModelViewTransform: Swift.String
export var SCNNormalTransform: Swift.String
export var SCNProgramCompilationError: Swift.Int
export var SCNProgramMappingChannelKey: Swift.String
export var SCNProjectionTransform: Swift.String
export var SCNSceneExportDestinationURL: Swift.String
export var SCNSceneSourceAssetAuthorKey: Swift.String
export var SCNSceneSourceAssetAuthoringToolKey: Swift.String
export var SCNSceneSourceAssetContributorsKey: Swift.String
export var SCNSceneSourceAssetCreatedDateKey: Swift.String
export var SCNSceneSourceAssetModifiedDateKey: Swift.String
export var SCNSceneSourceAssetUnitKey: Swift.String
export var SCNSceneSourceAssetUnitMeterKey: Swift.String
export var SCNSceneSourceAssetUnitNameKey: Swift.String
export var SCNSceneSourceAssetUpAxisKey: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNVector3EqualToVector3(param1: SceneKit.SCNVector3, param2: SceneKit.SCNVector3): Swift.Bool;
/**
 * @paramLabel _
 */
export function SCNVector3FromGLKVector3(param1: GLKit._GLKVector3): SceneKit.SCNVector3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNVector3Make(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): SceneKit.SCNVector3;
/**
 * @paramLabel _
 */
export function SCNVector3ToGLKVector3(param1: SceneKit.SCNVector3): GLKit._GLKVector3;
export var SCNVector3Zero: SceneKit.SCNVector3
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SCNVector4EqualToVector4(param1: SceneKit.SCNVector4, param2: SceneKit.SCNVector4): Swift.Bool;
/**
 * @paramLabel _
 */
export function SCNVector4FromGLKVector4(param1: GLKit._GLKVector4): SceneKit.SCNVector4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function SCNVector4Make(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): SceneKit.SCNVector4;
/**
 * @paramLabel _
 */
export function SCNVector4ToGLKVector4(param1: SceneKit.SCNVector4): GLKit._GLKVector4;
export var SCNVector4Zero: SceneKit.SCNVector4
export var SCNViewTransform: Swift.String
export var SCN_ENABLE_METAL: Swift.Int32
export var SCN_ENABLE_OPENGL: Swift.Int32