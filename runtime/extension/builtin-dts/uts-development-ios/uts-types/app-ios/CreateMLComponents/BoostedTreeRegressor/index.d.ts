import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';

export class BoostedTreeRegressor<Annotation>{
    configuration: CreateMLComponents.BoostedTreeConfiguration
    annotationColumnID: TabularData.ColumnID<Annotation>
    featureColumnNames: Swift.String[]
    /**
     * @paramLabel annotationColumnName
     * @paramLabel featureColumnNames
     * @paramLabel configuration
     */
    constructor<Annotation>(annotationColumnName: Swift.String, featureColumnNames: Swift.String[], configuration: CreateMLComponents.BoostedTreeConfiguration);
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Annotation>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.TreeRegressorModel;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Annotation>(param1: CreateMLComponents.TreeRegressorModel, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Annotation>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TreeRegressorModel;
}