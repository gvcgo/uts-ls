import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';
import * as TabularData from 'TabularData';

export interface SupervisedTabularEstimator<Self.Transformer>{
    annotationColumnID: TabularData.ColumnID<Self.Annotation>
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<SupervisedTabularEstimator>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<SupervisedTabularEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<SupervisedTabularEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     */
    fitted<SupervisedTabularEstimator>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<SupervisedTabularEstimator, Self.Transformer>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<SupervisedTabularEstimator, Self.Transformer>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<SupervisedTabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    write<SupervisedTabularEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    read<SupervisedTabularEstimator>(from: Foundation.URL): Self.Transformer;
}