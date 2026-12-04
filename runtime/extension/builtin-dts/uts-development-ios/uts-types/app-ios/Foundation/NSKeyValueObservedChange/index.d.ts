import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NSKeyValueObservedChange<Value>{
    kind: Foundation.NSKeyValueChange
    newValue: Value
    oldValue: Value
    indexes: Foundation.IndexSet
    isPrior: Swift.Bool
}