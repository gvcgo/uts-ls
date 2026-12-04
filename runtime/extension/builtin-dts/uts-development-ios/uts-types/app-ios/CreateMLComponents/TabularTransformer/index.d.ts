import * as Foundation from 'Foundation';
import * as CreateMLComponents from 'CreateMLComponents';
import * as TabularData from 'TabularData';

export interface TabularTransformer<TabularTransformer> extends Transformer{
    /**
     * @paramLabel _
     * @paramLabel eventHandler
     */
    callAsFunction<TabularTransformer>(param1: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): TabularData.DataFrame;
    /**
     * @paramLabel _
     */
    appending<TabularTransformer, Other>(param1: Other): some;
    adaptedAsEstimator<TabularTransformer>(): CreateMLComponents.TabularTransformerToEstimatorAdaptor<TabularTransformer>;
    adaptedAsUpdatableEstimator<TabularTransformer>(): CreateMLComponents.TabularTransformerToUpdatableEstimatorAdaptor<TabularTransformer>;
    /**
     * @paramLabel _
     */
    appending<TabularTransformer, Other>(param1: Other): CreateMLComponents.ComposedTabularTransformer<TabularTransformer, Other>;
    /**
     * @paramLabel to
     */
    export<TabularTransformer>(to: Foundation.URL): void;
    /**
     * @paramLabel _
     */
    appending<TabularTransformer, Other>(param1: Other): some;
}