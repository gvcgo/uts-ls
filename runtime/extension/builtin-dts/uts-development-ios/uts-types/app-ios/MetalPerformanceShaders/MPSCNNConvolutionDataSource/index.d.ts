import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The protocol that provides convolution filter weights and bias terms.
 */
export interface MPSCNNConvolutionDataSource<MPSCNNConvolutionDataSource> extends NSObjectProtocol, NSCopying{
    dataType<MPSCNNConvolutionDataSource>(): MetalPerformanceShaders.MPSDataType;
    descriptor<MPSCNNConvolutionDataSource>(): MetalPerformanceShaders.MPSCNNConvolutionDescriptor;
    weights<MPSCNNConvolutionDataSource>(): Swift.UnsafeMutableRawPointer;
    biasTerms<MPSCNNConvolutionDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    load<MPSCNNConvolutionDataSource>(): Swift.Bool;
    purge<MPSCNNConvolutionDataSource>(): void;
    label<MPSCNNConvolutionDataSource>(): Swift.String;
    rangesForUInt8Kernel<MPSCNNConvolutionDataSource>(): Swift.UnsafeMutablePointer<Swift.SIMD2>;
    lookupTableForUInt8Kernel<MPSCNNConvolutionDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    weightsQuantizationType<MPSCNNConvolutionDataSource>(): MetalPerformanceShaders.MPSCNNWeightsQuantizationType;
    /**
     * @paramLabel with
     * @paramLabel gradientState
     * @paramLabel sourceState
     */
    update<MPSCNNConvolutionDataSource>(_with: Metal.MTLCommandBuffer, gradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, sourceState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState;
    /**
     * @paramLabel with
     * @paramLabel sourceState
     */
    update<MPSCNNConvolutionDataSource>(_with: MetalPerformanceShaders.MPSCNNConvolutionGradientState, sourceState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): Swift.Bool;
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy<MPSCNNConvolutionDataSource>(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSCNNConvolutionDataSource;
    weightsLayout<MPSCNNConvolutionDataSource>(): MetalPerformanceShaders.MPSCNNConvolutionWeightsLayout;
    kernelWeightsDataType<MPSCNNConvolutionDataSource>(): MetalPerformanceShaders.MPSDataType;
}