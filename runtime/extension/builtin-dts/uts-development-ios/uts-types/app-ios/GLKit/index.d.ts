export * from "./_GLKVertexAttributeParameters"
export * from "./_GLKVector4"
export * from "./_GLKVector3"
export * from "./_GLKVector2"
export * from "./_GLKQuaternion"
export * from "./_GLKMatrix4"
export * from "./_GLKMatrix3"
export * from "./_GLKMatrix2"
export * from "./GLKViewDrawableStencilFormat"
export * from "./GLKViewDrawableMultisample"
export * from "./GLKViewDrawableDepthFormat"
export * from "./GLKViewDrawableColorFormat"
export * from "./GLKViewDelegate"
export * from "./GLKViewControllerDelegate"
export * from "./GLKViewController"
export * from "./GLKView"
export * from "./GLKVertexAttrib"
export * from "./GLKTextureTarget"
export * from "./GLKTextureLoaderError"
export * from "./GLKTextureLoader"
export * from "./GLKTextureInfoOrigin"
export * from "./GLKTextureInfoAlphaState"
export * from "./GLKTextureInfo"
export * from "./GLKTextureEnvMode"
export * from "./GLKSubmesh"
export * from "./GLKSkyboxEffect"
export * from "./GLKReflectionMapEffect"
export * from "./GLKNamedEffect"
export * from "./GLKMeshBufferAllocator"
export * from "./GLKMeshBuffer"
export * from "./GLKMesh"
export * from "./GLKMatrixStack"
export * from "./GLKLightingType"
export * from "./GLKFogMode"
export * from "./GLKEffectPropertyTransform"
export * from "./GLKEffectPropertyTexture"
export * from "./GLKEffectPropertyMaterial"
export * from "./GLKEffectPropertyLight"
export * from "./GLKEffectPropertyFog"
export * from "./GLKEffectProperty"
export * from "./GLKBaseEffect"

import * as ModelIO from 'ModelIO';
import * as CoreFoundation from 'CoreFoundation';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 */
export function GLKMathDegreesToRadians(param1: Swift.Float): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMathProject(param1: GLKit._GLKVector3, param2: GLKit._GLKMatrix4, param3: GLKit._GLKMatrix4, param4: Swift.UnsafeMutablePointer<Swift.Int32>): GLKit._GLKVector3;
/**
 * @paramLabel _
 */
export function GLKMathRadiansToDegrees(param1: Swift.Float): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMathUnproject(param1: GLKit._GLKVector3, param2: GLKit._GLKMatrix4, param3: GLKit._GLKMatrix4, param4: Swift.UnsafeMutablePointer<Swift.Int32>, param5: Swift.UnsafeMutablePointer<Swift.Bool>): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Add(param1: GLKit._GLKMatrix3, param2: GLKit._GLKMatrix3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3GetColumn(param1: GLKit._GLKMatrix3, param2: Swift.Int32): GLKit._GLKVector3;
/**
 * @paramLabel _
 */
export function GLKMatrix3GetMatrix2(param1: GLKit._GLKMatrix3): GLKit._GLKMatrix2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3GetRow(param1: GLKit._GLKMatrix3, param2: Swift.Int32): GLKit._GLKVector3;
export var GLKMatrix3Identity: GLKit._GLKMatrix3
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Invert(param1: GLKit._GLKMatrix3, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3InvertAndTranspose(param1: GLKit._GLKMatrix3, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Make(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float, param7: Swift.Float, param8: Swift.Float, param9: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MakeAndTranspose(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float, param7: Swift.Float, param8: Swift.Float, param9: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MakeRotation(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MakeScale(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3MakeWithArray(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3MakeWithArrayAndTranspose(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MakeWithColumns(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3, param3: GLKit._GLKVector3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3MakeWithQuaternion(param1: GLKit._GLKQuaternion): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MakeWithRows(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3, param3: GLKit._GLKVector3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3MakeXRotation(param1: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3MakeYRotation(param1: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3MakeZRotation(param1: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Multiply(param1: GLKit._GLKMatrix3, param2: GLKit._GLKMatrix3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MultiplyVector3(param1: GLKit._GLKMatrix3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3MultiplyVector3Array(param1: GLKit._GLKMatrix3, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector3>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Rotate(param1: GLKit._GLKMatrix3, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3RotateWithVector3(param1: GLKit._GLKMatrix3, param2: Swift.Float, param3: GLKit._GLKVector3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3RotateWithVector4(param1: GLKit._GLKMatrix3, param2: Swift.Float, param3: GLKit._GLKVector4): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3RotateX(param1: GLKit._GLKMatrix3, param2: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3RotateY(param1: GLKit._GLKMatrix3, param2: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3RotateZ(param1: GLKit._GLKMatrix3, param2: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Scale(param1: GLKit._GLKMatrix3, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3ScaleWithVector3(param1: GLKit._GLKMatrix3, param2: GLKit._GLKVector3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3ScaleWithVector4(param1: GLKit._GLKMatrix3, param2: GLKit._GLKVector4): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3SetColumn(param1: GLKit._GLKMatrix3, param2: Swift.Int32, param3: GLKit._GLKVector3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3SetRow(param1: GLKit._GLKMatrix3, param2: Swift.Int32, param3: GLKit._GLKVector3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix3Subtract(param1: GLKit._GLKMatrix3, param2: GLKit._GLKMatrix3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrix3Transpose(param1: GLKit._GLKMatrix3): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Add(param1: GLKit._GLKMatrix4, param2: GLKit._GLKMatrix4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4GetColumn(param1: GLKit._GLKMatrix4, param2: Swift.Int32): GLKit._GLKVector4;
/**
 * @paramLabel _
 */
export function GLKMatrix4GetMatrix2(param1: GLKit._GLKMatrix4): GLKit._GLKMatrix2;
/**
 * @paramLabel _
 */
export function GLKMatrix4GetMatrix3(param1: GLKit._GLKMatrix4): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4GetRow(param1: GLKit._GLKMatrix4, param2: Swift.Int32): GLKit._GLKVector4;
export var GLKMatrix4Identity: GLKit._GLKMatrix4
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Invert(param1: GLKit._GLKMatrix4, param2: Swift.UnsafeMutablePointer<Swift.Bool>): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4InvertAndTranspose(param1: GLKit._GLKMatrix4, param2: Swift.UnsafeMutablePointer<Swift.Bool>): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Make(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float, param7: Swift.Float, param8: Swift.Float, param9: Swift.Float, param10: Swift.Float, param11: Swift.Float, param12: Swift.Float, param13: Swift.Float, param14: Swift.Float, param15: Swift.Float, param16: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeAndTranspose(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float, param7: Swift.Float, param8: Swift.Float, param9: Swift.Float, param10: Swift.Float, param11: Swift.Float, param12: Swift.Float, param13: Swift.Float, param14: Swift.Float, param15: Swift.Float, param16: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeFrustum(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeLookAt(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float, param7: Swift.Float, param8: Swift.Float, param9: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeOrtho(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakePerspective(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeRotation(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeScale(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeTranslation(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4MakeWithArray(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4MakeWithArrayAndTranspose(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeWithColumns(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4, param3: GLKit._GLKVector4, param4: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4MakeWithQuaternion(param1: GLKit._GLKQuaternion): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MakeWithRows(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4, param3: GLKit._GLKVector4, param4: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4MakeXRotation(param1: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4MakeYRotation(param1: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4MakeZRotation(param1: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Multiply(param1: GLKit._GLKMatrix4, param2: GLKit._GLKMatrix4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyAndProjectVector3(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyAndProjectVector3Array(param1: GLKit._GLKMatrix4, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector3>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyVector3(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyVector3Array(param1: GLKit._GLKMatrix4, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector3>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyVector3ArrayWithTranslation(param1: GLKit._GLKMatrix4, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector3>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyVector3WithTranslation(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyVector4(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4MultiplyVector4Array(param1: GLKit._GLKMatrix4, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector4>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Rotate(param1: GLKit._GLKMatrix4, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4RotateWithVector3(param1: GLKit._GLKMatrix4, param2: Swift.Float, param3: GLKit._GLKVector3): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4RotateWithVector4(param1: GLKit._GLKMatrix4, param2: Swift.Float, param3: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4RotateX(param1: GLKit._GLKMatrix4, param2: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4RotateY(param1: GLKit._GLKMatrix4, param2: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4RotateZ(param1: GLKit._GLKMatrix4, param2: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Scale(param1: GLKit._GLKMatrix4, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4ScaleWithVector3(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector3): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4ScaleWithVector4(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4SetColumn(param1: GLKit._GLKMatrix4, param2: Swift.Int32, param3: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4SetRow(param1: GLKit._GLKMatrix4, param2: Swift.Int32, param3: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Subtract(param1: GLKit._GLKMatrix4, param2: GLKit._GLKMatrix4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4Translate(param1: GLKit._GLKMatrix4, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4TranslateWithVector3(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector3): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrix4TranslateWithVector4(param1: GLKit._GLKMatrix4, param2: GLKit._GLKVector4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrix4Transpose(param1: GLKit._GLKMatrix4): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrixStackCreate(param1: CoreFoundation.CFAllocator): Swift.Unmanaged<GLKit.GLKMatrixStack>;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix2(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix2;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix3(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix3Inverse(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix3InverseTranspose(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix3;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix4(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix4Inverse(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix4;
/**
 * @paramLabel _
 */
export function GLKMatrixStackGetMatrix4InverseTranspose(param1: GLKit.GLKMatrixStack): GLKit._GLKMatrix4;
export function GLKMatrixStackGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackLoadMatrix4(param1: GLKit.GLKMatrixStack, param2: GLKit._GLKMatrix4): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackMultiplyMatrix4(param1: GLKit.GLKMatrixStack, param2: GLKit._GLKMatrix4): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackMultiplyMatrixStack(param1: GLKit.GLKMatrixStack, param2: GLKit.GLKMatrixStack): void;
/**
 * @paramLabel _
 */
export function GLKMatrixStackPop(param1: GLKit.GLKMatrixStack): void;
/**
 * @paramLabel _
 */
export function GLKMatrixStackPush(param1: GLKit.GLKMatrixStack): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackRotate(param1: GLKit.GLKMatrixStack, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackRotateWithVector3(param1: GLKit.GLKMatrixStack, param2: Swift.Float, param3: GLKit._GLKVector3): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackRotateWithVector4(param1: GLKit.GLKMatrixStack, param2: Swift.Float, param3: GLKit._GLKVector4): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackRotateX(param1: GLKit.GLKMatrixStack, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackRotateY(param1: GLKit.GLKMatrixStack, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackRotateZ(param1: GLKit.GLKMatrixStack, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackScale(param1: GLKit.GLKMatrixStack, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackScaleWithVector3(param1: GLKit.GLKMatrixStack, param2: GLKit._GLKVector3): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackScaleWithVector4(param1: GLKit.GLKMatrixStack, param2: GLKit._GLKVector4): void;
/**
 * @paramLabel _
 */
export function GLKMatrixStackSize(param1: GLKit.GLKMatrixStack): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackTranslate(param1: GLKit.GLKMatrixStack, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackTranslateWithVector3(param1: GLKit.GLKMatrixStack, param2: GLKit._GLKVector3): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKMatrixStackTranslateWithVector4(param1: GLKit.GLKMatrixStack, param2: GLKit._GLKVector4): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionAdd(param1: GLKit._GLKQuaternion, param2: GLKit._GLKQuaternion): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 */
export function GLKQuaternionAngle(param1: GLKit._GLKQuaternion): Swift.Float;
/**
 * @paramLabel _
 */
export function GLKQuaternionAxis(param1: GLKit._GLKQuaternion): GLKit._GLKVector3;
/**
 * @paramLabel _
 */
export function GLKQuaternionConjugate(param1: GLKit._GLKQuaternion): GLKit._GLKQuaternion;
export var GLKQuaternionIdentity: GLKit._GLKQuaternion
/**
 * @paramLabel _
 */
export function GLKQuaternionInvert(param1: GLKit._GLKQuaternion): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 */
export function GLKQuaternionLength(param1: GLKit._GLKQuaternion): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionMake(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionMakeWithAngleAndAxis(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionMakeWithAngleAndVector3Axis(param1: Swift.Float, param2: GLKit._GLKVector3): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 */
export function GLKQuaternionMakeWithArray(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 */
export function GLKQuaternionMakeWithMatrix3(param1: GLKit._GLKMatrix3): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 */
export function GLKQuaternionMakeWithMatrix4(param1: GLKit._GLKMatrix4): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionMakeWithVector3(param1: GLKit._GLKVector3, param2: Swift.Float): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionMultiply(param1: GLKit._GLKQuaternion, param2: GLKit._GLKQuaternion): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 */
export function GLKQuaternionNormalize(param1: GLKit._GLKQuaternion): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionRotateVector3(param1: GLKit._GLKQuaternion, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionRotateVector3Array(param1: GLKit._GLKQuaternion, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector3>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionRotateVector4(param1: GLKit._GLKQuaternion, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionRotateVector4Array(param1: GLKit._GLKQuaternion, param2: Swift.UnsafeMutablePointer<GLKit._GLKVector4>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionSlerp(param1: GLKit._GLKQuaternion, param2: GLKit._GLKQuaternion, param3: Swift.Float): GLKit._GLKQuaternion;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKQuaternionSubtract(param1: GLKit._GLKQuaternion, param2: GLKit._GLKQuaternion): GLKit._GLKQuaternion;
export var GLKTextureLoaderApplyPremultiplication: Swift.String
export var GLKTextureLoaderErrorDomain: Swift.String
export var GLKTextureLoaderErrorKey: Swift.String
export var GLKTextureLoaderGLErrorKey: Swift.String
export var GLKTextureLoaderGenerateMipmaps: Swift.String
export var GLKTextureLoaderGrayscaleAsAlpha: Swift.String
export var GLKTextureLoaderOriginBottomLeft: Swift.String
export var GLKTextureLoaderSRGB: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Add(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AddScalar(param1: GLKit._GLKVector2, param2: Swift.Float): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AllEqualToScalar(param1: GLKit._GLKVector2, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AllEqualToVector2(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AllGreaterThanOrEqualToScalar(param1: GLKit._GLKVector2, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AllGreaterThanOrEqualToVector2(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AllGreaterThanScalar(param1: GLKit._GLKVector2, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2AllGreaterThanVector2(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Distance(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Divide(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2DivideScalar(param1: GLKit._GLKVector2, param2: Swift.Float): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2DotProduct(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): Swift.Float;
/**
 * @paramLabel _
 */
export function GLKVector2Length(param1: GLKit._GLKVector2): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Lerp(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2, param3: Swift.Float): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Make(param1: Swift.Float, param2: Swift.Float): GLKit._GLKVector2;
/**
 * @paramLabel _
 */
export function GLKVector2MakeWithArray(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Maximum(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Minimum(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Multiply(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2MultiplyScalar(param1: GLKit._GLKVector2, param2: Swift.Float): GLKit._GLKVector2;
/**
 * @paramLabel _
 */
export function GLKVector2Negate(param1: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 */
export function GLKVector2Normalize(param1: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Project(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2Subtract(param1: GLKit._GLKVector2, param2: GLKit._GLKVector2): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector2SubtractScalar(param1: GLKit._GLKVector2, param2: Swift.Float): GLKit._GLKVector2;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Add(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AddScalar(param1: GLKit._GLKVector3, param2: Swift.Float): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AllEqualToScalar(param1: GLKit._GLKVector3, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AllEqualToVector3(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AllGreaterThanOrEqualToScalar(param1: GLKit._GLKVector3, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AllGreaterThanOrEqualToVector3(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AllGreaterThanScalar(param1: GLKit._GLKVector3, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3AllGreaterThanVector3(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3CrossProduct(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Distance(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Divide(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3DivideScalar(param1: GLKit._GLKVector3, param2: Swift.Float): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3DotProduct(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): Swift.Float;
/**
 * @paramLabel _
 */
export function GLKVector3Length(param1: GLKit._GLKVector3): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Lerp(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3, param3: Swift.Float): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Make(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): GLKit._GLKVector3;
/**
 * @paramLabel _
 */
export function GLKVector3MakeWithArray(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Maximum(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Minimum(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Multiply(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3MultiplyScalar(param1: GLKit._GLKVector3, param2: Swift.Float): GLKit._GLKVector3;
/**
 * @paramLabel _
 */
export function GLKVector3Negate(param1: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 */
export function GLKVector3Normalize(param1: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Project(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3Subtract(param1: GLKit._GLKVector3, param2: GLKit._GLKVector3): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector3SubtractScalar(param1: GLKit._GLKVector3, param2: Swift.Float): GLKit._GLKVector3;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Add(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AddScalar(param1: GLKit._GLKVector4, param2: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AllEqualToScalar(param1: GLKit._GLKVector4, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AllEqualToVector4(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AllGreaterThanOrEqualToScalar(param1: GLKit._GLKVector4, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AllGreaterThanOrEqualToVector4(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AllGreaterThanScalar(param1: GLKit._GLKVector4, param2: Swift.Float): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4AllGreaterThanVector4(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4CrossProduct(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Distance(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Divide(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4DivideScalar(param1: GLKit._GLKVector4, param2: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4DotProduct(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): Swift.Float;
/**
 * @paramLabel _
 */
export function GLKVector4Length(param1: GLKit._GLKVector4): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Lerp(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4, param3: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Make(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 */
export function GLKVector4MakeWithArray(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4MakeWithVector3(param1: GLKit._GLKVector3, param2: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Maximum(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Minimum(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Multiply(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4MultiplyScalar(param1: GLKit._GLKVector4, param2: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 */
export function GLKVector4Negate(param1: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 */
export function GLKVector4Normalize(param1: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Project(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4Subtract(param1: GLKit._GLKVector4, param2: GLKit._GLKVector4): GLKit._GLKVector4;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GLKVector4SubtractScalar(param1: GLKit._GLKVector4, param2: Swift.Float): GLKit._GLKVector4;
/**
 * @paramLabel _
 */
export function GLKVertexAttributeParametersFromModelIO(param1: ModelIO.MDLVertexFormat): GLKit._GLKVertexAttributeParameters;
/**
 * @paramLabel _
 */
export function NSStringFromGLKMatrix2(param1: GLKit._GLKMatrix2): Swift.String;
/**
 * @paramLabel _
 */
export function NSStringFromGLKMatrix3(param1: GLKit._GLKMatrix3): Swift.String;
/**
 * @paramLabel _
 */
export function NSStringFromGLKMatrix4(param1: GLKit._GLKMatrix4): Swift.String;
/**
 * @paramLabel _
 */
export function NSStringFromGLKQuaternion(param1: GLKit._GLKQuaternion): Swift.String;
/**
 * @paramLabel _
 */
export function NSStringFromGLKVector2(param1: GLKit._GLKVector2): Swift.String;
/**
 * @paramLabel _
 */
export function NSStringFromGLKVector3(param1: GLKit._GLKVector3): Swift.String;
/**
 * @paramLabel _
 */
export function NSStringFromGLKVector4(param1: GLKit._GLKVector4): Swift.String;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin___memcpy_chk(param1: Swift.UnsafeMutableRawPointer, param2: Swift.UnsafeRawPointer, param3: Swift.UInt, param4: Swift.UInt): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vext_v(param1: Swift.SIMD8<Swift.Int8>, param2: Swift.SIMD8<Swift.Int8>, param3: Swift.Int32, param4: Swift.Int32): Swift.SIMD8<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vextq_v(param1: Swift.SIMD16<Swift.Int8>, param2: Swift.SIMD16<Swift.Int8>, param3: Swift.Int32, param4: Swift.Int32): Swift.SIMD16<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vget_lane_f32(param1: Swift.SIMD2<Swift.Float>, param2: Swift.Int32): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vget_lane_i32(param1: Swift.SIMD2<Swift.Int32>, param2: Swift.Int32): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vgetq_lane_f32(param1: Swift.SIMD4<Swift.Float>, param2: Swift.Int32): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vld1_v(param1: Swift.UnsafeRawPointer, param2: Swift.Int32): Swift.SIMD8<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vld1q_v(param1: Swift.UnsafeRawPointer, param2: Swift.Int32): Swift.SIMD16<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vld4q_v(param1: Swift.UnsafeMutableRawPointer, param2: Swift.UnsafeRawPointer, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vsetq_lane_i32(param1: Swift.Int32, param2: Swift.SIMD4<Swift.Int32>, param3: Swift.Int32): Swift.SIMD4<Swift.Int32>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_neon_vst1q_v(param1: Swift.UnsafeMutableRawPointer, param2: Swift.SIMD16<Swift.Int8>, param3: Swift.Int32): void;
export var kGLKModelErrorDomain: Swift.String
export var kGLKModelErrorKey: Swift.String