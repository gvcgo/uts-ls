import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphStencilOpDescriptor extends ObjectiveC.NSObject{
    reductionMode: MetalPerformanceShadersGraph.MPSGraphReductionMode
    offsets: Foundation.NSNumber[]
    strides: Foundation.NSNumber[]
    dilationRates: Foundation.NSNumber[]
    explicitPadding: Foundation.NSNumber[]
    boundaryMode: MetalPerformanceShadersGraph.MPSGraphPaddingMode
    paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle
    paddingConstant: Swift.Float
    /**
     * @paramLabel reductionMode
     * @paramLabel offsets
     * @paramLabel strides
     * @paramLabel dilationRates
     * @paramLabel explicitPadding
     * @paramLabel boundaryMode
     * @paramLabel paddingStyle
     * @paramLabel paddingConstant
     */
    constructor(reductionMode: MetalPerformanceShadersGraph.MPSGraphReductionMode, offsets: Foundation.NSNumber[], strides: Foundation.NSNumber[], dilationRates: Foundation.NSNumber[], explicitPadding: Foundation.NSNumber[], boundaryMode: MetalPerformanceShadersGraph.MPSGraphPaddingMode, paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle, paddingConstant: Swift.Float);
    /**
     * @paramLabel offsets
     * @paramLabel explicitPadding
     */
    constructor(offsets: Foundation.NSNumber[], explicitPadding: Foundation.NSNumber[]);
    /**
     * @paramLabel explicitPadding
     */
    constructor(explicitPadding: Foundation.NSNumber[]);
    /**
     * @paramLabel paddingStyle
     */
    constructor(paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle);
    constructor();
}