export * from "./FilePathType"

import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';

export class DataFrameTemporalAnnotationParameters<Annotation>{
    filePathType: CreateMLComponents.DataFrameTemporalAnnotationParameters
    filePathColumnID: TabularData.ColumnID<Swift.String>
    annotationColumnID: TabularData.ColumnID<Annotation>
    startTimeColumnID: TabularData.ColumnID<Swift.Double>
    endTimeColumnID: TabularData.ColumnID<Swift.Double>
    constructor<Annotation>();
}