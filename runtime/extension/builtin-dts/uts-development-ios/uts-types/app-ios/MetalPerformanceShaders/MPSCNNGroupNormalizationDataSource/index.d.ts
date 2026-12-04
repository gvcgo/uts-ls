import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export interface MPSCNNGroupNormalizationDataSource<MPSCNNGroupNormalizationDataSource> extends NSCopying, NSObjectProtocol{
    gamma<MPSCNNGroupNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    beta<MPSCNNGroupNormalizationDataSource>(): Swift.UnsafeMutablePointer<Swift.Float>;
    numberOfFeatureChannels: Swift.Int
    numberOfGroups: Swift.Int
    label<MPSCNNGroupNormalizationDataSource>(): Swift.String;
    /**
     * @paramLabel with
     * @paramLabel groupNormalizationStateBatch
     */
    updateGammaAndBeta<MPSCNNGroupNormalizationDataSource>(_with: Metal.MTLCommandBuffer, groupNormalizationStateBatch: MetalPerformanceShaders.MPSCNNGroupNormalizationGradientState[]): MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState;
    /**
     * @paramLabel withGroupNormalizationStateBatch
     */
    updateGammaAndBeta<MPSCNNGroupNormalizationDataSource>(withGroupNormalizationStateBatch: MetalPerformanceShaders.MPSCNNGroupNormalizationGradientState[]): Swift.Bool;
    epsilon<MPSCNNGroupNormalizationDataSource>(): Swift.Float;
    /**
     * @paramLabel with
     */
    encode<MPSCNNGroupNormalizationDataSource>(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel coder
     */
    constructor<MPSCNNGroupNormalizationDataSource>(coder: Foundation.NSCoder);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy<MPSCNNGroupNormalizationDataSource>(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSCNNGroupNormalizationDataSource;
}

export namespace MPSCNNGroupNormalizationDataSource{
    export var supportsSecureCoding: Swift.Bool
}