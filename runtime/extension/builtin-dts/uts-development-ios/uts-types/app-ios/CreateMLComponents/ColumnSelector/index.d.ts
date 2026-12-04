import * as TabularData from 'TabularData';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class ColumnSelector<Estimator, UnwrappedInput>{
    columnSelection: CreateMLComponents.ColumnSelection
    estimator: Estimator
    /**
     * @paramLabel _
     * @paramLabel estimator
     */
    constructor<Estimator, UnwrappedInput>(param1: CreateMLComponents.ColumnSelection, estimator: Estimator);
    /**
     * @paramLabel _
     * @paramLabel transformer
     */
    constructor<Estimator = CreateMLComponents.TransformerToEstimatorAdaptor<T>, UnwrappedInput, T>(param1: CreateMLComponents.ColumnSelection, transformer: T);
    /**
     * @paramLabel columns
     * @paramLabel estimator
     */
    constructor<Estimator, UnwrappedInput>(columns: Swift.String[], estimator: Estimator);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Estimator, UnwrappedInput>(to: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ColumnSelectorTransformer<Estimator.Transformer, UnwrappedInput>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Estimator, UnwrappedInput>(param1: CreateMLComponents.ColumnSelectorTransformer<Estimator.Transformer, UnwrappedInput>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Estimator, UnwrappedInput>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.ColumnSelectorTransformer<Estimator.Transformer, UnwrappedInput>;
}