import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Swift from 'Swift';

export class MPSGraphConvolution2DOpDescriptor extends ObjectiveC.NSObject{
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
    weightsLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout
    groups: Swift.Int
    /**
     * @paramLabel strideInX
     * @paramLabel strideInY
     * @paramLabel dilationRateInX
     * @paramLabel dilationRateInY
     * @paramLabel groups
     * @paramLabel paddingLeft
     * @paramLabel paddingRight
     * @paramLabel paddingTop
     * @paramLabel paddingBottom
     * @paramLabel paddingStyle
     * @paramLabel dataLayout
     * @paramLabel weightsLayout
     */
    constructor(strideInX: Swift.Int, strideInY: Swift.Int, dilationRateInX: Swift.Int, dilationRateInY: Swift.Int, groups: Swift.Int, paddingLeft: Swift.Int, paddingRight: Swift.Int, paddingTop: Swift.Int, paddingBottom: Swift.Int, paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle, dataLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, weightsLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout);
    /**
     * @paramLabel strideInX
     * @paramLabel strideInY
     * @paramLabel dilationRateInX
     * @paramLabel dilationRateInY
     * @paramLabel groups
     * @paramLabel paddingStyle
     * @paramLabel dataLayout
     * @paramLabel weightsLayout
     */
    constructor(strideInX: Swift.Int, strideInY: Swift.Int, dilationRateInX: Swift.Int, dilationRateInY: Swift.Int, groups: Swift.Int, paddingStyle: MetalPerformanceShadersGraph.MPSGraphPaddingStyle, dataLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, weightsLayout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout);
    /**
     * @paramLabel _
     * @paramLabel paddingRight
     * @paramLabel paddingTop
     * @paramLabel paddingBottom
     */
    setExplicitPaddingWithPaddingLeft(param1: Swift.Int, paddingRight: Swift.Int, paddingTop: Swift.Int, paddingBottom: Swift.Int): void;
    constructor();
}