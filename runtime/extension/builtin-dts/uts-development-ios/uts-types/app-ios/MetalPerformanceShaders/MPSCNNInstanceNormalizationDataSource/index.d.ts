import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A protocol that defines methods that an instance normalization uses to initialize scale factors and bias terms.
 */
export interface MPSCNNInstanceNormalizationDataSource<MPSCNNInstanceNormalizationDataSource> extends NSCopying, NSObjectProtocol{
    gamma<MPSCNNInstanceNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    beta<MPSCNNInstanceNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    numberOfFeatureChannels: Swift.Int
    label<MPSCNNInstanceNormalizationDataSource>(): Swift.String;
    /**
     * @paramLabel with
     * @paramLabel instanceNormalizationStateBatch
     */
    updateGammaAndBeta<MPSCNNInstanceNormalizationDataSource>(_with: Metal.MTLCommandBuffer, instanceNormalizationStateBatch: MetalPerformanceShaders.MPSCNNInstanceNormalizationGradientState[]): MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState;
    /**
     * @paramLabel withInstanceNormalizationStateBatch
     */
    updateGammaAndBeta<MPSCNNInstanceNormalizationDataSource>(withInstanceNormalizationStateBatch: MetalPerformanceShaders.MPSCNNInstanceNormalizationGradientState[]): Swift.Bool;
    epsilon<MPSCNNInstanceNormalizationDataSource>(): Swift.Float;
    /**
     * @paramLabel with
     */
    encode<MPSCNNInstanceNormalizationDataSource>(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel coder
     */
    constructor<MPSCNNInstanceNormalizationDataSource>(coder: Foundation.NSCoder);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy<MPSCNNInstanceNormalizationDataSource>(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSCNNInstanceNormalizationDataSource;
    load<MPSCNNInstanceNormalizationDataSource>(): Swift.Bool;
    purge<MPSCNNInstanceNormalizationDataSource>(): void;
}

export namespace MPSCNNInstanceNormalizationDataSource{
    export var supportsSecureCoding: Swift.Bool
}