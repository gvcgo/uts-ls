export * from "./CAValueFunctionName"
export * from "./CAValueFunction"
export * from "./CATransitionType"
export * from "./CATransitionSubtype"
export * from "./CATransition"
export * from "./CATransformLayer"
export * from "./CATransform3D"
export * from "./CATransaction"
export * from "./CATiledLayer"
export * from "./CATextLayerTruncationMode"
export * from "./CATextLayerAlignmentMode"
export * from "./CATextLayer"
export * from "./CASpringAnimation"
export * from "./CAShapeLayerLineJoin"
export * from "./CAShapeLayerLineCap"
export * from "./CAShapeLayerFillRule"
export * from "./CAShapeLayer"
export * from "./CAScrollLayerScrollMode"
export * from "./CAScrollLayer"
export * from "./CAReplicatorLayer"
export * from "./CARenderer"
export * from "./CAPropertyAnimation"
export * from "./CAMetalLayer"
export * from "./CAMetalDrawable"
export * from "./CAMediaTimingFunctionName"
export * from "./CAMediaTimingFunction"
export * from "./CAMediaTimingFillMode"
export * from "./CAMediaTiming"
export * from "./CALayerDelegate"
export * from "./CALayerCornerCurve"
export * from "./CALayerContentsGravity"
export * from "./CALayerContentsFormat"
export * from "./CALayerContentsFilter"
export * from "./CALayer"
export * from "./CAKeyframeAnimation"
export * from "./CAGradientLayerType"
export * from "./CAGradientLayer"
export * from "./CAFrameRateRange"
export * from "./CAEmitterLayerRenderMode"
export * from "./CAEmitterLayerEmitterShape"
export * from "./CAEmitterLayerEmitterMode"
export * from "./CAEmitterLayer"
export * from "./CAEmitterCell"
export * from "./CAEdgeAntialiasingMask"
export * from "./CAEDRMetadata"
export * from "./CAEAGLLayer"
export * from "./CADisplayLink"
export * from "./CACornerMask"
export * from "./CABasicAnimation"
export * from "./CAAnimationRotationMode"
export * from "./CAAnimationGroup"
export * from "./CAAnimationDelegate"
export * from "./CAAnimationCalculationMode"
export * from "./CAAnimation"
export * from "./CAAction"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

export function CACurrentMediaTime(): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DConcat(param1: QuartzCore.CATransform3D, param2: QuartzCore.CATransform3D): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DEqualToTransform(param1: QuartzCore.CATransform3D, param2: QuartzCore.CATransform3D): Swift.Bool;
/**
 * @paramLabel _
 */
export function CATransform3DGetAffineTransform(param1: QuartzCore.CATransform3D): CoreFoundation.CGAffineTransform;
export var CATransform3DIdentity: QuartzCore.CATransform3D
/**
 * @paramLabel _
 */
export function CATransform3DInvert(param1: QuartzCore.CATransform3D): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 */
export function CATransform3DIsAffine(param1: QuartzCore.CATransform3D): Swift.Bool;
/**
 * @paramLabel _
 */
export function CATransform3DIsIdentity(param1: QuartzCore.CATransform3D): Swift.Bool;
/**
 * @paramLabel _
 */
export function CATransform3DMakeAffineTransform(param1: CoreFoundation.CGAffineTransform): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DMakeRotation(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DMakeScale(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DMakeTranslation(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DRotate(param1: QuartzCore.CATransform3D, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat, param5: CoreGraphics.CGFloat): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DScale(param1: QuartzCore.CATransform3D, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat): QuartzCore.CATransform3D;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CATransform3DTranslate(param1: QuartzCore.CATransform3D, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat): QuartzCore.CATransform3D;
export var kCAOnOrderIn: Swift.String
export var kCAOnOrderOut: Swift.String
export var kCARendererColorSpace: Swift.String
export var kCARendererMetalCommandQueue: Swift.String
export var kCATransactionAnimationDuration: Swift.String
export var kCATransactionAnimationTimingFunction: Swift.String
export var kCATransactionCompletionBlock: Swift.String
export var kCATransactionDisableActions: Swift.String
export var kCATransition: Swift.String
export var CA_WARN_DEPRECATED: Swift.Int32