import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraph extends ObjectiveC.NSObject{
    options: MetalPerformanceShadersGraph.MPSGraphOptions
    static new(): MPSGraph;
    constructor();
    placeholderTensors: MetalPerformanceShadersGraph.MPSGraphTensor[]
    /**
     * @paramLabel with
     * @paramLabel feeds
     * @paramLabel targetTensors
     * @paramLabel targetOperations
     * @paramLabel compilationDescriptor
     */
    compile(_with: MetalPerformanceShadersGraph.MPSGraphDevice, feeds: , targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[], targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], compilationDescriptor: MetalPerformanceShadersGraph.MPSGraphCompilationDescriptor): MetalPerformanceShadersGraph.MPSGraphExecutable;
    /**
     * @paramLabel feeds
     * @paramLabel targetTensors
     * @paramLabel targetOperations
     */
    run(feeds: , targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[], targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[]): ;
    /**
     * @paramLabel with
     * @paramLabel feeds
     * @paramLabel targetTensors
     * @paramLabel targetOperations
     */
    run(_with: Metal.MTLCommandQueue, feeds: , targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[], targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[]): ;
    /**
     * @paramLabel with
     * @paramLabel feeds
     * @paramLabel targetOperations
     * @paramLabel resultsDictionary
     */
    run(_with: Metal.MTLCommandQueue, feeds: , targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], resultsDictionary: ): void;
    /**
     * @paramLabel feeds
     * @paramLabel targetTensors
     * @paramLabel targetOperations
     * @paramLabel executionDescriptor
     */
    runAsync(feeds: , targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[], targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutionDescriptor): ;
    /**
     * @paramLabel with
     * @paramLabel feeds
     * @paramLabel targetTensors
     * @paramLabel targetOperations
     * @paramLabel executionDescriptor
     */
    runAsync(_with: Metal.MTLCommandQueue, feeds: , targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[], targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutionDescriptor): ;
    /**
     * @paramLabel with
     * @paramLabel feeds
     * @paramLabel targetOperations
     * @paramLabel resultsDictionary
     * @paramLabel executionDescriptor
     */
    runAsync(_with: Metal.MTLCommandQueue, feeds: , targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], resultsDictionary: , executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutionDescriptor): void;
    /**
     * @paramLabel to
     * @paramLabel feeds
     * @paramLabel targetTensors
     * @paramLabel targetOperations
     * @paramLabel executionDescriptor
     */
    encode(to: MetalPerformanceShaders.MPSCommandBuffer, feeds: , targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[], targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutionDescriptor): ;
    /**
     * @paramLabel to
     * @paramLabel feeds
     * @paramLabel targetOperations
     * @paramLabel resultsDictionary
     * @paramLabel executionDescriptor
     */
    encode(to: MetalPerformanceShaders.MPSCommandBuffer, feeds: , targetOperations: MetalPerformanceShadersGraph.MPSGraphOperation[], resultsDictionary: , executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutionDescriptor): void;
    /**
     * @paramLabel of
     * @paramLabel with
     * @paramLabel name
     */
    gradients(of: MetalPerformanceShadersGraph.MPSGraphTensor, _with: MetalPerformanceShadersGraph.MPSGraphTensor[], name: Swift.String): ;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    reLU(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradient
     * @paramLabel sourceTensor
     * @paramLabel name
     */
    reLUGradient(withIncomingGradient: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    sigmoid(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradient
     * @paramLabel sourceTensor
     * @paramLabel name
     */
    sigmoidGradient(withIncomingGradient: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    softMax(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradient
     * @paramLabel sourceTensor
     * @paramLabel axis
     * @paramLabel name
     */
    softMaxGradient(withIncomingGradient: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel alpha
     * @paramLabel name
     */
    leakyReLU(_with: MetalPerformanceShadersGraph.MPSGraphTensor, alpha: Swift.Double, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel alphaTensor
     * @paramLabel name
     */
    leakyReLU(_with: MetalPerformanceShadersGraph.MPSGraphTensor, alphaTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradient
     * @paramLabel sourceTensor
     * @paramLabel alphaTensor
     * @paramLabel name
     */
    leakyReLUGradient(withIncomingGradient: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, alphaTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    identity(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    exponent(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    exponentBase2(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    exponentBase10(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    logarithm(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    logarithmBase2(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    logarithmBase10(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    square(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    squareRoot(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    reverseSquareRoot(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    reciprocal(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    absolute(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    negative(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    sign(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    signbit(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    ceil(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    floor(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    round(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    rint(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    sin(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    cos(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    tan(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    sinh(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    cosh(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    tanh(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    asin(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    acos(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    atan(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    asinh(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    acosh(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    atanh(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    not(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    isInfinite(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    isFinite(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    isNaN(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel name
     */
    erf(_with: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    truncate(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    bitwiseNOT(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    bitwisePopulationCount(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    addition(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    subtraction(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    multiplication(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    division(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    modulo(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    power(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    minimum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    maximum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    minimumWithNaNPropagation(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    maximumWithNaNPropagation(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    equal(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    notEqual(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    lessThan(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    lessThanOrEqualTo(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    greaterThan(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    greaterThanOrEqualTo(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    logicalAND(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    logicalOR(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    logicalNAND(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    logicalNOR(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    logicalXOR(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    logicalXNOR(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withPrimaryTensor
     * @paramLabel secondaryTensor
     * @paramLabel name
     */
    atan2(withPrimaryTensor: MetalPerformanceShadersGraph.MPSGraphTensor, secondaryTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    bitwiseAND(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    bitwiseOR(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    bitwiseXOR(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    bitwiseLeftShift(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    bitwiseRightShift(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel predicate
     * @paramLabel trueTensor
     * @paramLabel falseTensor
     * @paramLabel name
     */
    select(predicate: MetalPerformanceShadersGraph.MPSGraphTensor, trueTensor: MetalPerformanceShadersGraph.MPSGraphTensor, falseTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel min
     * @paramLabel max
     * @paramLabel name
     */
    clamp(param1: MetalPerformanceShadersGraph.MPSGraphTensor, min: MetalPerformanceShadersGraph.MPSGraphTensor, max: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    divisionNoNaN(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel name
     */
    floorModulo(param1: MetalPerformanceShadersGraph.MPSGraphTensor, param2: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel descriptor
     * @paramLabel name
     */
    convolution2D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShape
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolution2DDataGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShapeTensor
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolution2DDataGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel outputShape
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolution2DWeightsGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel outputShapeTensor
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolution2DWeightsGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    convolutionTranspose2D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShapeTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    convolutionTranspose2D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShape
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolutionTranspose2DDataGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShapeTensor
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolutionTranspose2DDataGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShape
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolutionTranspose2DWeightsGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShapeTensor
     * @paramLabel forwardConvolutionDescriptor
     * @paramLabel name
     */
    convolutionTranspose2DWeightsGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, forwardConvolutionDescriptor: MetalPerformanceShadersGraph.MPSGraphConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel dependentBlock
     * @paramLabel name
     */
    controlDependency(_with: MetalPerformanceShadersGraph.MPSGraphOperation[], dependentBlock: (param0: void)=> MetalPerformanceShadersGraph.MPSGraphTensor[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel then
     * @paramLabel else
     * @paramLabel name
     */
    if(param1: MetalPerformanceShadersGraph.MPSGraphTensor, then: (param0: void)=> MetalPerformanceShadersGraph.MPSGraphTensor[], _else: (param0: void)=> MetalPerformanceShadersGraph.MPSGraphTensor[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel initialInputs
     * @paramLabel before
     * @paramLabel after
     * @paramLabel name
     */
    while(initialInputs: MetalPerformanceShadersGraph.MPSGraphTensor[], before: (param0: [MetalPerformanceShadersGraph.MPSGraphTensor[], Foundation.NSMutableArray])=> MetalPerformanceShadersGraph.MPSGraphTensor, after: (param0: (MetalPerformanceShadersGraph.MPSGraphTensor[]))=> MetalPerformanceShadersGraph.MPSGraphTensor[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel lowerBound
     * @paramLabel upperBound
     * @paramLabel step
     * @paramLabel initialBodyArguments
     * @paramLabel body
     * @paramLabel name
     */
    for(lowerBound: MetalPerformanceShadersGraph.MPSGraphTensor, upperBound: MetalPerformanceShadersGraph.MPSGraphTensor, step: MetalPerformanceShadersGraph.MPSGraphTensor, initialBodyArguments: MetalPerformanceShadersGraph.MPSGraphTensor[], body: (param0: [MetalPerformanceShadersGraph.MPSGraphTensor, MetalPerformanceShadersGraph.MPSGraphTensor[]])=> MetalPerformanceShadersGraph.MPSGraphTensor[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel numberOfIterations
     * @paramLabel initialBodyArguments
     * @paramLabel body
     * @paramLabel name
     */
    for(numberOfIterations: MetalPerformanceShadersGraph.MPSGraphTensor, initialBodyArguments: MetalPerformanceShadersGraph.MPSGraphTensor[], body: (param0: [MetalPerformanceShadersGraph.MPSGraphTensor, MetalPerformanceShadersGraph.MPSGraphTensor[]])=> MetalPerformanceShadersGraph.MPSGraphTensor[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeSum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeSum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    cumulativeSum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    cumulativeSum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeProduct(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeProduct(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    cumulativeProduct(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    cumulativeProduct(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeMinimum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeMinimum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    cumulativeMinimum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    cumulativeMinimum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeMaximum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel exclusive
     * @paramLabel reverse
     * @paramLabel name
     */
    cumulativeMaximum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, exclusive: Swift.Bool, reverse: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    cumulativeMaximum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    cumulativeMaximum(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel descriptor
     * @paramLabel name
     */
    depthwiseConvolution2D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphDepthwiseConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    depthwiseConvolution2DDataGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphDepthwiseConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    depthwiseConvolution2DWeightsGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphDepthwiseConvolution2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel descriptor
     * @paramLabel name
     */
    depthwiseConvolution3D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphDepthwiseConvolution3DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel weights
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    depthwiseConvolution3DDataGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, weights: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphDepthwiseConvolution3DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    depthwiseConvolution3DWeightsGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphDepthwiseConvolution3DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withUpdatesTensor
     * @paramLabel indicesTensor
     * @paramLabel batchDimensions
     * @paramLabel name
     */
    gatherND(withUpdatesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, batchDimensions: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withUpdatesTensor
     * @paramLabel indicesTensor
     * @paramLabel axis
     * @paramLabel batchDimensions
     * @paramLabel name
     */
    gather(withUpdatesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, batchDimensions: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel name
     */
    gatherAlongAxis(param1: Swift.Int, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel name
     */
    gatherAlongAxisTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel numLower
     * @paramLabel numUpper
     * @paramLabel name
     */
    bandPart(param1: MetalPerformanceShadersGraph.MPSGraphTensor, numLower: Swift.Int, numUpper: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel numLowerTensor
     * @paramLabel numUpperTensor
     * @paramLabel name
     */
    bandPart(param1: MetalPerformanceShadersGraph.MPSGraphTensor, numLowerTensor: MetalPerformanceShadersGraph.MPSGraphTensor, numUpperTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel labels
     * @paramLabel axis
     * @paramLabel reuctionType
     * @paramLabel name
     */
    softMaxCrossEntropy(param1: MetalPerformanceShadersGraph.MPSGraphTensor, labels: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, reuctionType: MetalPerformanceShadersGraph.MPSGraphLossReductionType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel labels
     * @paramLabel axis
     * @paramLabel reuctionType
     * @paramLabel name
     */
    softMaxCrossEntropyGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, labels: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, reuctionType: MetalPerformanceShadersGraph.MPSGraphLossReductionType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel input
     * @paramLabel name
     */
    inverse(input: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel primary
     * @paramLabel secondary
     * @paramLabel name
     */
    matrixMultiplication(primary: MetalPerformanceShadersGraph.MPSGraphTensor, secondary: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel primary
     * @paramLabel secondary
     * @paramLabel resultDataType
     * @paramLabel name
     */
    HammingDistance(primary: MetalPerformanceShadersGraph.MPSGraphTensor, secondary: MetalPerformanceShadersGraph.MPSGraphTensor, resultDataType: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel shape
     * @paramLabel dataType
     * @paramLabel name
     */
    placeholder(shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel shape
     * @paramLabel name
     */
    placeholder(shape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel shape
     * @paramLabel dataType
     */
    constant(param1: Foundation.Data, shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel dataType
     */
    constant(param1: Swift.Double, dataType: MetalPerformanceShaders.MPSDataType): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel shape
     * @paramLabel dataType
     */
    constant(param1: Swift.Double, shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel shape
     * @paramLabel dataType
     * @paramLabel name
     */
    variable(_with: Foundation.Data, shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    read(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel tensor
     * @paramLabel name
     */
    assign(param1: MetalPerformanceShadersGraph.MPSGraphTensor, tensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphOperation;
    /**
     * @paramLabel of
     * @paramLabel axes
     * @paramLabel name
     */
    mean(of: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel of
     * @paramLabel mean
     * @paramLabel axes
     * @paramLabel name
     */
    variance(of: MetalPerformanceShadersGraph.MPSGraphTensor, mean: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel of
     * @paramLabel axes
     * @paramLabel name
     */
    variance(of: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel mean
     * @paramLabel variance
     * @paramLabel gamma
     * @paramLabel beta
     * @paramLabel epsilon
     * @paramLabel name
     */
    normalize(param1: MetalPerformanceShadersGraph.MPSGraphTensor, mean: MetalPerformanceShadersGraph.MPSGraphTensor, variance: MetalPerformanceShadersGraph.MPSGraphTensor, gamma: MetalPerformanceShadersGraph.MPSGraphTensor, beta: MetalPerformanceShadersGraph.MPSGraphTensor, epsilon: Swift.Float, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel mean
     * @paramLabel varianceTensor
     * @paramLabel reductionAxes
     * @paramLabel epsilon
     * @paramLabel name
     */
    normalizationGammaGradient(withIncomingGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, mean: MetalPerformanceShadersGraph.MPSGraphTensor, varianceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, reductionAxes: Foundation.NSNumber[], epsilon: Swift.Float, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel reductionAxes
     * @paramLabel name
     */
    normalizationBetaGradient(withIncomingGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, reductionAxes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel mean
     * @paramLabel varianceTensor
     * @paramLabel gammaTensor
     * @paramLabel gammaGradientTensor
     * @paramLabel betaGradientTensor
     * @paramLabel reductionAxes
     * @paramLabel epsilon
     * @paramLabel name
     */
    normalizationGradient(withIncomingGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, mean: MetalPerformanceShadersGraph.MPSGraphTensor, varianceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, gammaTensor: MetalPerformanceShadersGraph.MPSGraphTensor, gammaGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, betaGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, reductionAxes: Foundation.NSNumber[], epsilon: Swift.Float, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIndicesTensor
     * @paramLabel depth
     * @paramLabel axis
     * @paramLabel dataType
     * @paramLabel onValue
     * @paramLabel offValue
     * @paramLabel name
     */
    oneHot(withIndicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depth: Swift.Int, axis: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType, onValue: Swift.Double, offValue: Swift.Double, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIndicesTensor
     * @paramLabel depth
     * @paramLabel dataType
     * @paramLabel onValue
     * @paramLabel offValue
     * @paramLabel name
     */
    oneHot(withIndicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depth: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType, onValue: Swift.Double, offValue: Swift.Double, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIndicesTensor
     * @paramLabel depth
     * @paramLabel axis
     * @paramLabel dataType
     * @paramLabel name
     */
    oneHot(withIndicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depth: Swift.Int, axis: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIndicesTensor
     * @paramLabel depth
     * @paramLabel axis
     * @paramLabel name
     */
    oneHot(withIndicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depth: Swift.Int, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIndicesTensor
     * @paramLabel depth
     * @paramLabel dataType
     * @paramLabel name
     */
    oneHot(withIndicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depth: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIndicesTensor
     * @paramLabel depth
     * @paramLabel name
     */
    oneHot(withIndicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depth: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel learningRate
     * @paramLabel values
     * @paramLabel gradient
     * @paramLabel name
     */
    stochasticGradientDescent(learningRate: MetalPerformanceShadersGraph.MPSGraphTensor, values: MetalPerformanceShadersGraph.MPSGraphTensor, gradient: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel learningRate
     * @paramLabel variable
     * @paramLabel gradient
     * @paramLabel name
     */
    applyStochasticGradientDescent(learningRate: MetalPerformanceShadersGraph.MPSGraphTensor, variable: MetalPerformanceShadersGraph.MPSGraphVariableOp, gradient: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphOperation;
    /**
     * @paramLabel learningRate
     * @paramLabel beta1
     * @paramLabel beta2
     * @paramLabel epsilon
     * @paramLabel beta1Power
     * @paramLabel beta2Power
     * @paramLabel values
     * @paramLabel momentum
     * @paramLabel velocity
     * @paramLabel maximumVelocity
     * @paramLabel gradient
     * @paramLabel name
     */
    adam(learningRate: MetalPerformanceShadersGraph.MPSGraphTensor, beta1: MetalPerformanceShadersGraph.MPSGraphTensor, beta2: MetalPerformanceShadersGraph.MPSGraphTensor, epsilon: MetalPerformanceShadersGraph.MPSGraphTensor, beta1Power: MetalPerformanceShadersGraph.MPSGraphTensor, beta2Power: MetalPerformanceShadersGraph.MPSGraphTensor, values: MetalPerformanceShadersGraph.MPSGraphTensor, momentum: MetalPerformanceShadersGraph.MPSGraphTensor, velocity: MetalPerformanceShadersGraph.MPSGraphTensor, maximumVelocity: MetalPerformanceShadersGraph.MPSGraphTensor, gradient: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel currentLearningRate
     * @paramLabel beta1
     * @paramLabel beta2
     * @paramLabel epsilon
     * @paramLabel values
     * @paramLabel momentum
     * @paramLabel velocity
     * @paramLabel maximumVelocity
     * @paramLabel gradient
     * @paramLabel name
     */
    adam(currentLearningRate: MetalPerformanceShadersGraph.MPSGraphTensor, beta1: MetalPerformanceShadersGraph.MPSGraphTensor, beta2: MetalPerformanceShadersGraph.MPSGraphTensor, epsilon: MetalPerformanceShadersGraph.MPSGraphTensor, values: MetalPerformanceShadersGraph.MPSGraphTensor, momentum: MetalPerformanceShadersGraph.MPSGraphTensor, velocity: MetalPerformanceShadersGraph.MPSGraphTensor, maximumVelocity: MetalPerformanceShadersGraph.MPSGraphTensor, gradient: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel withSourceTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling2D(withSourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling2DReturnIndices(param1: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel withGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling2DGradient(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel indicesTensor
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling2DGradient(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel indicesTensor
     * @paramLabel outputShapeTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling2DGradient(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withSourceTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    avgPooling2D(withSourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    avgPooling2DGradient(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling2DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling4D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling4DReturnIndices(param1: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling4DGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel indicesTensor
     * @paramLabel outputShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling4DGradient(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, outputShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel indicesTensor
     * @paramLabel outputShapeTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    maxPooling4DGradient(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, outputShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel descriptor
     * @paramLabel name
     */
    avgPooling4D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel descriptor
     * @paramLabel name
     */
    avgPooling4DGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel descriptor
     * @paramLabel name
     */
    L2NormPooling4D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel source
     * @paramLabel descriptor
     * @paramLabel name
     */
    L2NormPooling4DGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, source: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphPooling4DOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withSeed
     * @paramLabel name
     */
    randomPhiloxStateTensor(withSeed: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withCounterLow
     * @paramLabel counterHigh
     * @paramLabel key
     * @paramLabel name
     */
    randomPhiloxStateTensor(withCounterLow: Swift.Int, counterHigh: Swift.Int, key: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShape
     * @paramLabel descriptor
     * @paramLabel name
     */
    randomTensor(withShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphRandomOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShapeTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    randomTensor(withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphRandomOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShape
     * @paramLabel descriptor
     * @paramLabel seed
     * @paramLabel name
     */
    randomTensor(withShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphRandomOpDescriptor, seed: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShapeTensor
     * @paramLabel descriptor
     * @paramLabel seed
     * @paramLabel name
     */
    randomTensor(withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphRandomOpDescriptor, seed: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShape
     * @paramLabel descriptor
     * @paramLabel stateTensor
     * @paramLabel name
     */
    randomTensor(withShape: Foundation.NSNumber[], descriptor: MetalPerformanceShadersGraph.MPSGraphRandomOpDescriptor, stateTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel withShapeTensor
     * @paramLabel descriptor
     * @paramLabel stateTensor
     * @paramLabel name
     */
    randomTensor(withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphRandomOpDescriptor, stateTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel withShape
     * @paramLabel name
     */
    randomUniformTensor(withShape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShapeTensor
     * @paramLabel name
     */
    randomUniformTensor(withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShape
     * @paramLabel seed
     * @paramLabel name
     */
    randomUniformTensor(withShape: Foundation.NSNumber[], seed: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShapeTensor
     * @paramLabel seed
     * @paramLabel name
     */
    randomUniformTensor(withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, seed: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withShape
     * @paramLabel stateTensor
     * @paramLabel name
     */
    randomUniformTensor(withShape: Foundation.NSNumber[], stateTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel withShapeTensor
     * @paramLabel stateTensor
     * @paramLabel name
     */
    randomUniformTensor(withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, stateTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel rate
     * @paramLabel name
     */
    dropout(param1: MetalPerformanceShadersGraph.MPSGraphTensor, rate: Swift.Double, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel rate
     * @paramLabel name
     */
    dropout(param1: MetalPerformanceShadersGraph.MPSGraphTensor, rate: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionSum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionSum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionMaximum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionMaximum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionMinimum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionMinimum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionMaximumPropagateNaN(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionMaximumPropagateNaN(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionMinimumPropagateNaN(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionMinimumPropagateNaN(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionProduct(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionProduct(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionArgMaximum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionArgMinimum(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionAnd(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionAnd(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axis
     * @paramLabel name
     */
    reductionOr(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel with
     * @paramLabel axes
     * @paramLabel name
     */
    reductionOr(_with: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel size
     * @paramLabel mode
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resize(param1: MetalPerformanceShadersGraph.MPSGraphTensor, size: Foundation.NSNumber[], mode: MetalPerformanceShadersGraph.MPSGraphResizeMode, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel sizeTensor
     * @paramLabel mode
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resize(param1: MetalPerformanceShadersGraph.MPSGraphTensor, sizeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, mode: MetalPerformanceShadersGraph.MPSGraphResizeMode, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel sizeTensor
     * @paramLabel nearestRoundingMode
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resizeNearest(param1: MetalPerformanceShadersGraph.MPSGraphTensor, sizeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, nearestRoundingMode: MetalPerformanceShadersGraph.MPSGraphResizeNearestRoundingMode, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel sizeTensor
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resizeBilinear(param1: MetalPerformanceShadersGraph.MPSGraphTensor, sizeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel sizeTensor
     * @paramLabel scaleOffsetTensor
     * @paramLabel mode
     * @paramLabel layout
     * @paramLabel name
     */
    resize(param1: MetalPerformanceShadersGraph.MPSGraphTensor, sizeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, scaleOffsetTensor: MetalPerformanceShadersGraph.MPSGraphTensor, mode: MetalPerformanceShadersGraph.MPSGraphResizeMode, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel sizeTensor
     * @paramLabel scaleOffsetTensor
     * @paramLabel nearestRoundingMode
     * @paramLabel layout
     * @paramLabel name
     */
    resizeNearest(param1: MetalPerformanceShadersGraph.MPSGraphTensor, sizeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, scaleOffsetTensor: MetalPerformanceShadersGraph.MPSGraphTensor, nearestRoundingMode: MetalPerformanceShadersGraph.MPSGraphResizeNearestRoundingMode, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel sizeTensor
     * @paramLabel scaleOffsetTensor
     * @paramLabel layout
     * @paramLabel name
     */
    resizeBilinear(param1: MetalPerformanceShadersGraph.MPSGraphTensor, sizeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, scaleOffsetTensor: MetalPerformanceShadersGraph.MPSGraphTensor, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel input
     * @paramLabel mode
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resize(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, mode: MetalPerformanceShadersGraph.MPSGraphResizeMode, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel input
     * @paramLabel nearestRoundingMode
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resizeNearest(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, nearestRoundingMode: MetalPerformanceShadersGraph.MPSGraphResizeNearestRoundingMode, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel input
     * @paramLabel centerResult
     * @paramLabel alignCorners
     * @paramLabel layout
     * @paramLabel name
     */
    resizeBilinear(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, centerResult: Swift.Bool, alignCorners: Swift.Bool, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel input
     * @paramLabel scaleOffsetTensor
     * @paramLabel mode
     * @paramLabel layout
     * @paramLabel name
     */
    resize(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, scaleOffsetTensor: MetalPerformanceShadersGraph.MPSGraphTensor, mode: MetalPerformanceShadersGraph.MPSGraphResizeMode, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel input
     * @paramLabel scaleOffsetTensor
     * @paramLabel nearestRoundingMode
     * @paramLabel layout
     * @paramLabel name
     */
    resizeNearest(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, scaleOffsetTensor: MetalPerformanceShadersGraph.MPSGraphTensor, nearestRoundingMode: MetalPerformanceShadersGraph.MPSGraphResizeNearestRoundingMode, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withGradientTensor
     * @paramLabel input
     * @paramLabel scaleOffsetTensor
     * @paramLabel layout
     * @paramLabel name
     */
    resizeBilinear(withGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, scaleOffsetTensor: MetalPerformanceShadersGraph.MPSGraphTensor, layout: MetalPerformanceShadersGraph.MPSGraphTensorNamedDataLayout, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel mask
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNN(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNN(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel initState
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNN(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel stateGradient
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel mask
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNNGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, stateGradient: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel mask
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNNGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNNGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel initState
     * @paramLabel descriptor
     * @paramLabel name
     */
    singleGateRNNGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphSingleGateRNNDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel initCell
     * @paramLabel mask
     * @paramLabel peephole
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTM(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, initCell: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, peephole: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel initCell
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTM(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, initCell: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel initState
     * @paramLabel initCell
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTM(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, initCell: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel cellOutputFwd
     * @paramLabel stateGradient
     * @paramLabel cellGradient
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel initCell
     * @paramLabel mask
     * @paramLabel peephole
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTMGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, cellOutputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, stateGradient: MetalPerformanceShadersGraph.MPSGraphTensor, cellGradient: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, initCell: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, peephole: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel cellOutputFwd
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel initCell
     * @paramLabel mask
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTMGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, cellOutputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, initCell: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel cellOutputFwd
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel initCell
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTMGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, cellOutputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, initCell: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel cellOutputFwd
     * @paramLabel descriptor
     * @paramLabel name
     */
    LSTMGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, cellOutputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphLSTMDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel mask
     * @paramLabel secondaryBias
     * @paramLabel descriptor
     * @paramLabel name
     */
    GRU(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, secondaryBias: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphGRUDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel descriptor
     * @paramLabel name
     */
    GRU(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphGRUDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel descriptor
     * @paramLabel name
     */
    GRU(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphGRUDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel outputFwd
     * @paramLabel stateGradient
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel mask
     * @paramLabel secondaryBias
     * @paramLabel descriptor
     * @paramLabel name
     */
    GRUGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, outputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, stateGradient: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, mask: MetalPerformanceShadersGraph.MPSGraphTensor, secondaryBias: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphGRUDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel outputFwd
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel initState
     * @paramLabel descriptor
     * @paramLabel name
     */
    GRUGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, outputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, initState: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphGRUDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel recurrentWeight
     * @paramLabel sourceGradient
     * @paramLabel zState
     * @paramLabel outputFwd
     * @paramLabel inputWeight
     * @paramLabel bias
     * @paramLabel descriptor
     * @paramLabel name
     */
    GRUGradients(param1: MetalPerformanceShadersGraph.MPSGraphTensor, recurrentWeight: MetalPerformanceShadersGraph.MPSGraphTensor, sourceGradient: MetalPerformanceShadersGraph.MPSGraphTensor, zState: MetalPerformanceShadersGraph.MPSGraphTensor, outputFwd: MetalPerformanceShadersGraph.MPSGraphTensor, inputWeight: MetalPerformanceShadersGraph.MPSGraphTensor, bias: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphGRUDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel withUpdatesTensor
     * @paramLabel indicesTensor
     * @paramLabel shape
     * @paramLabel batchDimensions
     * @paramLabel mode
     * @paramLabel name
     */
    scatterND(withUpdatesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], batchDimensions: Swift.Int, mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withUpdatesTensor
     * @paramLabel indicesTensor
     * @paramLabel shape
     * @paramLabel batchDimensions
     * @paramLabel name
     */
    scatterND(withUpdatesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, indicesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], batchDimensions: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel batchDimensions
     * @paramLabel mode
     * @paramLabel name
     */
    scatterNDWithData(param1: MetalPerformanceShadersGraph.MPSGraphTensor, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, batchDimensions: Swift.Int, mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel indices
     * @paramLabel shape
     * @paramLabel axis
     * @paramLabel mode
     * @paramLabel name
     */
    scatter(param1: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], axis: Swift.Int, mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel axis
     * @paramLabel mode
     * @paramLabel name
     */
    scatterWithData(param1: MetalPerformanceShadersGraph.MPSGraphTensor, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel shape
     * @paramLabel mode
     * @paramLabel name
     */
    scatterAlongAxis(param1: Swift.Int, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel shape
     * @paramLabel mode
     * @paramLabel name
     */
    scatterAlongAxisTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel data
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel mode
     * @paramLabel name
     */
    scatterAlongAxis(param1: Swift.Int, data: MetalPerformanceShadersGraph.MPSGraphTensor, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel data
     * @paramLabel updates
     * @paramLabel indices
     * @paramLabel mode
     * @paramLabel name
     */
    scatterAlongAxisTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, data: MetalPerformanceShadersGraph.MPSGraphTensor, updates: MetalPerformanceShadersGraph.MPSGraphTensor, indices: MetalPerformanceShadersGraph.MPSGraphTensor, mode: MetalPerformanceShadersGraph.MPSGraphScatterMode, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel descending
     * @paramLabel name
     */
    sort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, descending: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel descending
     * @paramLabel name
     */
    sort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descending: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    sort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    sort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel descending
     * @paramLabel name
     */
    argSort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, descending: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel descending
     * @paramLabel name
     */
    argSort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descending: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    argSort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    argSort(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel sparseTensorWithType
     * @paramLabel tensors
     * @paramLabel shape
     * @paramLabel dataType
     * @paramLabel name
     */
    sparseTensor(sparseTensorWithType: MetalPerformanceShadersGraph.MPSGraphSparseStorageType, tensors: MetalPerformanceShadersGraph.MPSGraphTensor[], shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel sparseTensorWithDescriptor
     * @paramLabel tensors
     * @paramLabel shape
     * @paramLabel name
     */
    sparseTensor(sparseTensorWithDescriptor: MetalPerformanceShadersGraph.MPSGraphCreateSparseOpDescriptor, tensors: MetalPerformanceShadersGraph.MPSGraphTensor[], shape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withSourceTensor
     * @paramLabel weightsTensor
     * @paramLabel descriptor
     * @paramLabel name
     */
    stencil(withSourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, weightsTensor: MetalPerformanceShadersGraph.MPSGraphTensor, descriptor: MetalPerformanceShadersGraph.MPSGraphStencilOpDescriptor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel shape
     * @paramLabel name
     */
    reshape(param1: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel shapeTensor
     * @paramLabel name
     */
    reshape(param1: MetalPerformanceShadersGraph.MPSGraphTensor, shapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel dimension
     * @paramLabel withDimension
     * @paramLabel name
     */
    transposeTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, dimension: Swift.Int, withDimension: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel permutation
     * @paramLabel name
     */
    transpose(param1: MetalPerformanceShadersGraph.MPSGraphTensor, permutation: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel dimension
     * @paramLabel start
     * @paramLabel length
     * @paramLabel name
     */
    sliceTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, dimension: Swift.Int, start: Swift.Int, length: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel starts
     * @paramLabel ends
     * @paramLabel strides
     * @paramLabel name
     */
    sliceTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, starts: Foundation.NSNumber[], ends: Foundation.NSNumber[], strides: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel starts
     * @paramLabel ends
     * @paramLabel strides
     * @paramLabel startMask
     * @paramLabel endMask
     * @paramLabel squeezeMask
     * @paramLabel name
     */
    sliceTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, starts: Foundation.NSNumber[], ends: Foundation.NSNumber[], strides: Foundation.NSNumber[], startMask: Swift.UInt32, endMask: Swift.UInt32, squeezeMask: Swift.UInt32, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel fwdInShapeTensor
     * @paramLabel starts
     * @paramLabel ends
     * @paramLabel strides
     * @paramLabel name
     */
    sliceGradientTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, fwdInShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, starts: Foundation.NSNumber[], ends: Foundation.NSNumber[], strides: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel fwdInShapeTensor
     * @paramLabel starts
     * @paramLabel ends
     * @paramLabel strides
     * @paramLabel startMask
     * @paramLabel endMask
     * @paramLabel squeezeMask
     * @paramLabel name
     */
    sliceGradientTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, fwdInShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, starts: Foundation.NSNumber[], ends: Foundation.NSNumber[], strides: Foundation.NSNumber[], startMask: Swift.UInt32, endMask: Swift.UInt32, squeezeMask: Swift.UInt32, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel dimension
     * @paramLabel name
     */
    concatTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, _with: MetalPerformanceShadersGraph.MPSGraphTensor, dimension: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel dimension
     * @paramLabel name
     */
    concatTensors(param1: MetalPerformanceShadersGraph.MPSGraphTensor[], dimension: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel dimension
     * @paramLabel interleave
     * @paramLabel name
     */
    concatTensors(param1: MetalPerformanceShadersGraph.MPSGraphTensor[], dimension: Swift.Int, interleave: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel withMultiplier
     * @paramLabel name
     */
    tileTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, withMultiplier: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel withMultiplier
     * @paramLabel name
     */
    tileGradient(withIncomingGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, withMultiplier: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel leftPadding
     * @paramLabel rightPadding
     * @paramLabel constantValue
     * @paramLabel name
     */
    padTensor(param1: MetalPerformanceShadersGraph.MPSGraphTensor, _with: MetalPerformanceShadersGraph.MPSGraphPaddingMode, leftPadding: Foundation.NSNumber[], rightPadding: Foundation.NSNumber[], constantValue: Swift.Double, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel withIncomingGradientTensor
     * @paramLabel sourceTensor
     * @paramLabel paddingMode
     * @paramLabel leftPadding
     * @paramLabel rightPadding
     * @paramLabel name
     */
    padGradient(withIncomingGradientTensor: MetalPerformanceShadersGraph.MPSGraphTensor, sourceTensor: MetalPerformanceShadersGraph.MPSGraphTensor, paddingMode: MetalPerformanceShadersGraph.MPSGraphPaddingMode, leftPadding: Foundation.NSNumber[], rightPadding: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel toDepth2DTensor
     * @paramLabel widthAxis
     * @paramLabel heightAxis
     * @paramLabel depthAxis
     * @paramLabel blockSize
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    space(toDepth2DTensor: MetalPerformanceShadersGraph.MPSGraphTensor, widthAxis: Swift.Int, heightAxis: Swift.Int, depthAxis: Swift.Int, blockSize: Swift.Int, usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel toDepth2DTensor
     * @paramLabel widthAxisTensor
     * @paramLabel heightAxisTensor
     * @paramLabel depthAxisTensor
     * @paramLabel blockSize
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    space(toDepth2DTensor: MetalPerformanceShadersGraph.MPSGraphTensor, widthAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, heightAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depthAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, blockSize: Swift.Int, usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel toSpace2DTensor
     * @paramLabel widthAxis
     * @paramLabel heightAxis
     * @paramLabel depthAxis
     * @paramLabel blockSize
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    depth(toSpace2DTensor: MetalPerformanceShadersGraph.MPSGraphTensor, widthAxis: Swift.Int, heightAxis: Swift.Int, depthAxis: Swift.Int, blockSize: Swift.Int, usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel toSpace2DTensor
     * @paramLabel widthAxisTensor
     * @paramLabel heightAxisTensor
     * @paramLabel depthAxisTensor
     * @paramLabel blockSize
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    depth(toSpace2DTensor: MetalPerformanceShadersGraph.MPSGraphTensor, widthAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, heightAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, depthAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, blockSize: Swift.Int, usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel spatialAxes
     * @paramLabel batchAxis
     * @paramLabel blockDimensions
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    spaceToBatch(param1: MetalPerformanceShadersGraph.MPSGraphTensor, spatialAxes: Foundation.NSNumber[], batchAxis: Swift.Int, blockDimensions: Foundation.NSNumber[], usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel spatialAxesTensor
     * @paramLabel batchAxisTensor
     * @paramLabel blockDimensionsTensor
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    spaceToBatch(param1: MetalPerformanceShadersGraph.MPSGraphTensor, spatialAxesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, batchAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, blockDimensionsTensor: MetalPerformanceShadersGraph.MPSGraphTensor, usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel spatialAxes
     * @paramLabel batchAxis
     * @paramLabel blockDimensions
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    batchToSpace(param1: MetalPerformanceShadersGraph.MPSGraphTensor, spatialAxes: Foundation.NSNumber[], batchAxis: Swift.Int, blockDimensions: Foundation.NSNumber[], usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel spatialAxesTensor
     * @paramLabel batchAxisTensor
     * @paramLabel blockDimensionsTensor
     * @paramLabel usePixelShuffleOrder
     * @paramLabel name
     */
    batchToSpace(param1: MetalPerformanceShadersGraph.MPSGraphTensor, spatialAxesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, batchAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, blockDimensionsTensor: MetalPerformanceShadersGraph.MPSGraphTensor, usePixelShuffleOrder: Swift.Bool, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axesTensor
     * @paramLabel name
     */
    reverse(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axes
     * @paramLabel name
     */
    reverse(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    reverse(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    flatten2D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axisTensor
     * @paramLabel name
     */
    flatten2D(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel shape
     * @paramLabel name
     */
    broadcast(param1: MetalPerformanceShadersGraph.MPSGraphTensor, shape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel shapeTensor
     * @paramLabel name
     */
    broadcast(param1: MetalPerformanceShadersGraph.MPSGraphTensor, shapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    shapeOf(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel name
     */
    cast(param1: MetalPerformanceShadersGraph.MPSGraphTensor, to: MetalPerformanceShaders.MPSDataType, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    stack(param1: MetalPerformanceShadersGraph.MPSGraphTensor[], axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel splitSizes
     * @paramLabel axis
     * @paramLabel name
     */
    split(param1: MetalPerformanceShadersGraph.MPSGraphTensor, splitSizes: Foundation.NSNumber[], axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel splitSizesTensor
     * @paramLabel axis
     * @paramLabel name
     */
    split(param1: MetalPerformanceShadersGraph.MPSGraphTensor, splitSizesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel numSplits
     * @paramLabel axis
     * @paramLabel name
     */
    split(param1: MetalPerformanceShadersGraph.MPSGraphTensor, numSplits: Swift.Int, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel name
     */
    squeeze(param1: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    squeeze(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axes
     * @paramLabel name
     */
    squeeze(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axesTensor
     * @paramLabel name
     */
    squeeze(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel name
     */
    expandDims(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axis: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axes
     * @paramLabel name
     */
    expandDims(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axes: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel axesTensor
     * @paramLabel name
     */
    expandDims(param1: MetalPerformanceShadersGraph.MPSGraphTensor, axesTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel alongAxis
     * @paramLabel withShape
     * @paramLabel name
     */
    coordinate(alongAxis: Swift.Int, withShape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel alongAxisTensor
     * @paramLabel withShape
     * @paramLabel name
     */
    coordinate(alongAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, withShape: Foundation.NSNumber[], name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel alongAxis
     * @paramLabel withShapeTensor
     * @paramLabel name
     */
    coordinate(alongAxis: Swift.Int, withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel alongAxisTensor
     * @paramLabel withShapeTensor
     * @paramLabel name
     */
    coordinate(alongAxisTensor: MetalPerformanceShadersGraph.MPSGraphTensor, withShapeTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel k
     * @paramLabel name
     */
    topK(param1: MetalPerformanceShadersGraph.MPSGraphTensor, k: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel kTensor
     * @paramLabel name
     */
    topK(param1: MetalPerformanceShadersGraph.MPSGraphTensor, kTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor[];
    /**
     * @paramLabel _
     * @paramLabel input
     * @paramLabel k
     * @paramLabel name
     */
    topKGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, k: Swift.Int, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
    /**
     * @paramLabel _
     * @paramLabel input
     * @paramLabel kTensor
     * @paramLabel name
     */
    topKGradient(param1: MetalPerformanceShadersGraph.MPSGraphTensor, input: MetalPerformanceShadersGraph.MPSGraphTensor, kTensor: MetalPerformanceShadersGraph.MPSGraphTensor, name: Swift.String): MetalPerformanceShadersGraph.MPSGraphTensor;
}