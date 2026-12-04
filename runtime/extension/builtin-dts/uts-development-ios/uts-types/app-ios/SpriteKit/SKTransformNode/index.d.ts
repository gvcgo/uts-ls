import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A node that allows its children to rotate in 3D.
 */
export class SKTransformNode extends SpriteKit.SKNode{
    xRotation: CoreGraphics.CGFloat
    yRotation: CoreGraphics.CGFloat
    /**
     * @paramLabel _
     */
    setEulerAngles(param1: Swift.SIMD3<Swift.Float>): void;
    eulerAngles(): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel _
     */
    setRotationMatrix(param1: simd.simd_float3x3): void;
    rotationMatrix(): simd.simd_float3x3;
    /**
     * @paramLabel _
     */
    setQuaternion(param1: simd.simd_quatf): void;
    quaternion(): simd.simd_quatf;
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}