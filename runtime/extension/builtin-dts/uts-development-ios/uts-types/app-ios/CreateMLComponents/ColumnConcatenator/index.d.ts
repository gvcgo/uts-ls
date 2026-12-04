import * as TabularData from 'TabularData';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class ColumnConcatenator<Scalar>{
    columnSelection: CreateMLComponents.ColumnSelection
    concatenatedColumnName: Swift.String
    /**
     * @paramLabel columnSelection
     * @paramLabel concatenatedColumnName
     */
    constructor<Scalar>(columnSelection: CreateMLComponents.ColumnSelection, concatenatedColumnName: Swift.String);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar>(to: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): TabularData.DataFrame;
    debugDescription: Swift.String
}