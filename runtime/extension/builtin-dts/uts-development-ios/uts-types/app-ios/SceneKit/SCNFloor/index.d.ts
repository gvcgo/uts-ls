import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A plane that can optionally display a reflection of the scene above it.
 */
export class SCNFloor extends SceneKit.SCNGeometry{
    /**
     * The intensity of the scene’s reflection on the floor. Animatable.
     */
    reflectivity: CoreGraphics.CGFloat
    /**
     * The distance from the floor at which scene contents are reflected at full intensity. Animatable.
     */
    reflectionFalloffStart: CoreGraphics.CGFloat
    /**
     * The distance from the floor at which scene contents are no longer reflected. Animatable.
     */
    reflectionFalloffEnd: CoreGraphics.CGFloat
    /**
     * A mask that defines which categories of other objects show reflections on the floor.
     */
    reflectionCategoryBitMask: Swift.Int
    /**
     * The extent of the floor along its x-axis. Animatable.
     */
    width: CoreGraphics.CGFloat
    /**
     * The extent of the floor along its z-axis. Animatable.
     */
    length: CoreGraphics.CGFloat
    /**
     * The resolution scale factor of the offscreen buffer that SceneKit uses to render reflections.
     */
    reflectionResolutionScaleFactor: CoreGraphics.CGFloat
    /**
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    constructor();
}