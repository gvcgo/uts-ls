import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';

export class BoostedTreeClassifier<Label>{
    configuration: CreateMLComponents.BoostedTreeConfiguration
    annotationColumnID: TabularData.ColumnID<Label>
    featureColumnNames: Swift.String[]
    labels: Swift.Set
    /**
     * @paramLabel labels
     * @paramLabel annotationColumnName
     * @paramLabel featureColumnNames
     * @paramLabel configuration
     */
    constructor<Label>(labels: Swift.Set, annotationColumnName: Swift.String, featureColumnNames: Swift.String[], configuration: CreateMLComponents.BoostedTreeConfiguration);
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Label>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.TreeClassifierModel<Label>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Label>(param1: CreateMLComponents.TreeClassifierModel<Label>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Label>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TreeClassifierModel<Label>;
}