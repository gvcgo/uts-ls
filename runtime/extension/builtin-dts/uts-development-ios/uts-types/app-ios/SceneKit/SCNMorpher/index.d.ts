import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * An object that manages smooth transitions between a node's base geometry and one or more target geometries.
 */
export class SCNMorpher extends ObjectiveC.NSObject{
    /**
     * The array of target geometries to morph between.
     */
    targets: SceneKit.SCNGeometry[]
    weights: Foundation.NSNumber[]
    /**
     * Specifies a weight value at a specified target index.
     * @paramLabel _
     * @paramLabel forTargetAt
     */
    setWeight(param1: CoreGraphics.CGFloat, forTargetAt: Swift.Int): void;
    /**
     * Returns the weight value for the specified target index.
     * @paramLabel forTargetAt
     */
    weight(forTargetAt: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Specifies a weight value at a specified target index.
     * @paramLabel _
     * @paramLabel forTargetNamed
     */
    setWeight(param1: CoreGraphics.CGFloat, forTargetNamed: Swift.String): void;
    /**
     * Returns the weight value for the specified target index.
     * @paramLabel forTargetNamed
     */
    weight(forTargetNamed: Swift.String): CoreGraphics.CGFloat;
    /**
     * The interpolation formula for blending between target geometries.
     */
    calculationMode: SceneKit.SCNMorpherCalculationMode
    unifiesNormals: Swift.Bool
    constructor();
}