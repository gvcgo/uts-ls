import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Swift from 'Swift';

export class MPSGraphPooling2DOpDescriptor extends ObjectiveC.NSObject{
    kernelWidth: Swift.Int
    kernelHeight: Swift.Int
    strideInX: Swift.Int
    strideInY: Swift.Int
    dilationRateInX: Swift.Int
    dilationRateInY: Swift.Int
    paddingLeft: Swift.Int
    paddingRight: Swift.Int
    paddingTop: Swift.Int
    paddingBottom: Swift.Int
    paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle
    dataLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout
    returnIndicesMode: MetalPerformanceShadersGraph.MPSGraphPoolingReturnIndicesMode
    returnIndicesDataType: MetalPerformanceShaders.MPSDataType
    ceilMode: Swift.Bool
    includeZeroPadToAverage: Swift.Bool
    /**
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInX
     * @paramLabel strideInY
     * @paramLabel dilationRateInX
     * @paramLabel dilationRateInY
     * @paramLabel paddingLeft
     * @paramLabel paddingRight
     * @paramLabel paddingTop
     * @paramLabel paddingBottom
     * @paramLabel paddingStyle
     * @paramLabel dataLayout
     */
    constructor(kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInX: Swift.Int, strideInY: Swift.Int, dilationRateInX: Swift.Int, dilationRateInY: Swift.Int, paddingLeft: Swift.Int, paddingRight: Swift.Int, paddingTop: Swift.Int, paddingBottom: Swift.Int, paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle, dataLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout);
    /**
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel strideInX
     * @paramLabel strideInY
     * @paramLabel paddingStyle
     * @paramLabel dataLayout
     */
    constructor(kernelWidth: Swift.Int, kernelHeight: Swift.Int, strideInX: Swift.Int, strideInY: Swift.Int, paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle, dataLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout);
    /**
     * @paramLabel _
     * @paramLabel paddingRight
     * @paramLabel paddingTop
     * @paramLabel paddingBottom
     */
    setExplicitPaddingWithPaddingLeft(param1: Swift.Int, paddingRight: Swift.Int, paddingTop: Swift.Int, paddingBottom: Swift.Int): void;
    constructor();
}