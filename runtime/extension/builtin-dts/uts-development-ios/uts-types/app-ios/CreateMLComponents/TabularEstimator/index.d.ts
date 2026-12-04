import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as TabularData from 'TabularData';
import * as Self from 'Self';

export interface TabularEstimator<Self.Transformer>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<TabularEstimator>(to: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<TabularEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<TabularEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel annotationColumnID
     */
    adaptedAsSupervised<TabularEstimator, Annotation>(annotationColumnID: TabularData.ColumnID<Annotation>): CreateMLComponents.TabularEstimatorToSupervisedAdaptor<TabularEstimator, Annotation>;
    /**
     * @paramLabel to
     */
    fitted<TabularEstimator, Self.Transformer>(to: TabularData.DataFrame): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<TabularEstimator, Self.Transformer>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<TabularEstimator, Self.Transformer>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<TabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    write<TabularEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    read<TabularEstimator>(from: Foundation.URL): Self.Transformer;
}