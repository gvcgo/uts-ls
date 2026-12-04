import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as TabularData from 'TabularData';

export class TreeClassifierModel<Label>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Label>(to: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): TabularData.DataFrame;
    debugDescription: Swift.String
}