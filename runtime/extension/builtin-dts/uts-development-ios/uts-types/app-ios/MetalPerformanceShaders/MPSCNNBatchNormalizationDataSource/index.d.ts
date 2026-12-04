import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A protocol that defines methods that a batch normalization state uses to initialize scale factors, bias terms, and batch statistics.
 */
export interface MPSCNNBatchNormalizationDataSource<MPSCNNBatchNormalizationDataSource> extends NSCopying, NSObjectProtocol{
    numberOfFeatureChannels<MPSCNNBatchNormalizationDataSource>(): Swift.Int;
    gamma<MPSCNNBatchNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    beta<MPSCNNBatchNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    mean<MPSCNNBatchNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    variance<MPSCNNBatchNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    load<MPSCNNBatchNormalizationDataSource>(): Swift.Bool;
    purge<MPSCNNBatchNormalizationDataSource>(): void;
    label<MPSCNNBatchNormalizationDataSource>(): Swift.String;
    /**
     * @paramLabel with
     * @paramLabel batchNormalizationState
     */
    updateGammaAndBeta<MPSCNNBatchNormalizationDataSource>(_with: Metal.MTLCommandBuffer, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState): MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState;
    /**
     * @paramLabel with
     * @paramLabel batchNormalizationState
     */
    updateMeanAndVariance<MPSCNNBatchNormalizationDataSource>(_with: Metal.MTLCommandBuffer, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState): MetalPerformanceShaders.MPSCNNNormalizationMeanAndVarianceState;
    /**
     * @paramLabel with
     */
    updateGammaAndBeta<MPSCNNBatchNormalizationDataSource>(_with: MetalPerformanceShaders.MPSCNNBatchNormalizationState): Swift.Bool;
    /**
     * @paramLabel with
     */
    updateMeanAndVariance<MPSCNNBatchNormalizationDataSource>(_with: MetalPerformanceShaders.MPSCNNBatchNormalizationState): Swift.Bool;
    epsilon<MPSCNNBatchNormalizationDataSource>(): Swift.Float;
    /**
     * @paramLabel with
     */
    encode<MPSCNNBatchNormalizationDataSource>(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel coder
     */
    constructor<MPSCNNBatchNormalizationDataSource>(coder: Foundation.NSCoder);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy<MPSCNNBatchNormalizationDataSource>(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSCNNBatchNormalizationDataSource;
}

export namespace MPSCNNBatchNormalizationDataSource{
    export var supportsSecureCoding: Swift.Bool
}