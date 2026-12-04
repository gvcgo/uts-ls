import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Foundation from 'Foundation';

export class MPSGraphPooling4DOpDescriptor extends ObjectiveC.NSObject{
    kernelSizes: Foundation.NSNumber[]
    strides: Foundation.NSNumber[]
    dilationRates: Foundation.NSNumber[]
    paddingValues: Foundation.NSNumber[]
    paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle
    ceilMode: Swift.Bool
    includeZeroPadToAverage: Swift.Bool
    returnIndicesMode: MetalPerformanceShadersGraph.MPSGraphPoolingReturnIndicesMode
    returnIndicesDataType: MetalPerformanceShaders.MPSDataType
    /**
     * @paramLabel kernelSizes
     * @paramLabel strides
     * @paramLabel dilationRates
     * @paramLabel paddingValues
     * @paramLabel paddingStyle
     */
    constructor(kernelSizes: Foundation.NSNumber[], strides: Foundation.NSNumber[], dilationRates: Foundation.NSNumber[], paddingValues: Foundation.NSNumber[], paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle);
    /**
     * @paramLabel kernelSizes
     * @paramLabel paddingStyle
     */
    constructor(kernelSizes: Foundation.NSNumber[], paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle);
    constructor();
}