import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options that define a graph's padding. 
 */
export class MPSNNPaddingMethod{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static centered: MetalPerformanceShaders.MPSNNPaddingMethod
    static alignTopLeft: MetalPerformanceShaders.MPSNNPaddingMethod
    static alignBottomRight: MetalPerformanceShaders.MPSNNPaddingMethod
    static align_reserved: MetalPerformanceShaders.MPSNNPaddingMethod
    static alignMask: MetalPerformanceShaders.MPSNNPaddingMethod
    /**
     * A padding method where leftover padding is added to the top or left side of image as appropriate.	  
     */
    static topLeft: MetalPerformanceShaders.MPSNNPaddingMethod
    static addRemainderToTopRight: MetalPerformanceShaders.MPSNNPaddingMethod
    static addRemainderToBottomLeft: MetalPerformanceShaders.MPSNNPaddingMethod
    static addRemainderToBottomRight: MetalPerformanceShaders.MPSNNPaddingMethod
    static addRemainderToMask: MetalPerformanceShaders.MPSNNPaddingMethod
    /**
     * A padding method where result values are only produced for the area that is guaranteed to have all of its input values defined   
     */
    static validOnly: MetalPerformanceShaders.MPSNNPaddingMethod
    static sizeSame: MetalPerformanceShaders.MPSNNPaddingMethod
    static sizeFull: MetalPerformanceShaders.MPSNNPaddingMethod
    static size_reserved: MetalPerformanceShaders.MPSNNPaddingMethod
    static customWhitelistForNodeFusion: MetalPerformanceShaders.MPSNNPaddingMethod
    static customAllowForNodeFusion: MetalPerformanceShaders.MPSNNPaddingMethod
    static custom: MetalPerformanceShaders.MPSNNPaddingMethod
    static sizeMask: MetalPerformanceShaders.MPSNNPaddingMethod
    static excludeEdges: MetalPerformanceShaders.MPSNNPaddingMethod
}