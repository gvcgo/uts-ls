import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A representation of a four-component vector.
 */
export class SCNVector4{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel w
     */
    constructor(x: Swift.Float, y: Swift.Float, z: Swift.Float, w: Swift.Float);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    constructor(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    constructor(param1: Swift.Double, param2: Swift.Double, param3: Swift.Double, param4: Swift.Double);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    constructor(param1: Swift.Int, param2: Swift.Int, param3: Swift.Int, param4: Swift.Int);
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.SIMD4<Swift.Float>);
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.SIMD4<Swift.Double>);
}