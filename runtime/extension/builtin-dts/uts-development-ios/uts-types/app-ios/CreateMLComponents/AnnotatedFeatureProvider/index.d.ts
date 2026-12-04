import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';
import * as TabularData from 'TabularData';

export class AnnotatedFeatureProvider<Base, UnwrappedInput>{
    base: Base
    annotationColumnID: TabularData.ColumnID<Base.Annotation>
    featuresColumnName: Swift.String
    resultsColumnName: Swift.String
    /**
     * @paramLabel _
     * @paramLabel annotationsColumnName
     * @paramLabel featuresColumnName
     * @paramLabel resultsColumnName
     */
    constructor<Base, UnwrappedInput>(param1: Base, annotationsColumnName: Swift.String, featuresColumnName: Swift.String, resultsColumnName: Swift.String);
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Base, UnwrappedInput>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ColumnSelectorTransformer<Base.Transformer, UnwrappedInput>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Base, UnwrappedInput>(param1: CreateMLComponents.ColumnSelectorTransformer<Base.Transformer, UnwrappedInput>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Base, UnwrappedInput>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.ColumnSelectorTransformer<Base.Transformer, UnwrappedInput>;
}