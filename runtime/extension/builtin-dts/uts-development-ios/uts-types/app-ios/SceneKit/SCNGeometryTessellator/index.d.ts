import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as CoreGraphics from 'CoreGraphics';

export class SCNGeometryTessellator extends ObjectiveC.NSObject{
    tessellationFactorScale: CoreGraphics.CGFloat
    tessellationPartitionMode: Metal.MTLTessellationPartitionMode
    isAdaptive: Swift.Bool
    isScreenSpace: Swift.Bool
    edgeTessellationFactor: CoreGraphics.CGFloat
    insideTessellationFactor: CoreGraphics.CGFloat
    maximumEdgeLength: CoreGraphics.CGFloat
    smoothingMode: SceneKit.SCNTessellationSmoothingMode
    constructor();
}