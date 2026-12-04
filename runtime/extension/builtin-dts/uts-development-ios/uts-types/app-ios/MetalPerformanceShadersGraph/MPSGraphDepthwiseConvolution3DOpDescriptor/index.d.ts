import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Foundation from 'Foundation';

export class MPSGraphDepthwiseConvolution3DOpDescriptor extends ObjectiveC.NSObject{
    strides: Foundation.NSNumber[]
    dilationRates: Foundation.NSNumber[]
    paddingValues: Foundation.NSNumber[]
    paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle
    channelDimensionIndex: Swift.Int
    /**
     * @paramLabel strides
     * @paramLabel dilationRates
     * @paramLabel paddingValues
     * @paramLabel paddingStyle
     */
    constructor(strides: Foundation.NSNumber[], dilationRates: Foundation.NSNumber[], paddingValues: Foundation.NSNumber[], paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle);
    /**
     * @paramLabel paddingStyle
     */
    constructor(paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle);
    constructor();
}