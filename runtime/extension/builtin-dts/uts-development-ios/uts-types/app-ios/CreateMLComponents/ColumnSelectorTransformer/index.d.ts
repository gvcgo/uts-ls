import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';

export class ColumnSelectorTransformer<Base, UnwrappedInput>{
    transformers: 
    columnMapping: 
    /**
     * @paramLabel transformers
     * @paramLabel columnMapping
     */
    constructor<Base, UnwrappedInput>(transformers: , columnMapping: );
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Base, UnwrappedInput>(to: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): TabularData.DataFrame;
    debugDescription: Swift.String
    /**
     * @paramLabel to
     */
    encode<Base, UnwrappedInput>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Base, UnwrappedInput>(from: Swift.Decoder);
}