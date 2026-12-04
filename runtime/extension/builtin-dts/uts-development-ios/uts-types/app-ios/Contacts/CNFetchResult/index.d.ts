import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

export class CNFetchResult<ValueType> extends ObjectiveC.NSObject{
    value: ValueType
    currentHistoryToken: Foundation.Data
}