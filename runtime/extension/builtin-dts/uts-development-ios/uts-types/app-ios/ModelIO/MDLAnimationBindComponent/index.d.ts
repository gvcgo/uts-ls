import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

export class MDLAnimationBindComponent extends ObjectiveC.NSObject{
    skeleton: ModelIO.MDLSkeleton
    jointAnimation: ModelIO.MDLJointAnimation
    jointPaths: Swift.String[]
    geometryBindTransform: simd.simd_double4x4
    constructor();
}