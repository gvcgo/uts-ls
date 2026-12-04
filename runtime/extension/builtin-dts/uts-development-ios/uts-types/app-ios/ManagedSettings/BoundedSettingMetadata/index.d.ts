import * as Swift from 'Swift';

export class BoundedSettingMetadata<Value>{
    defaultValue: Value
    bounds: Swift.ClosedRange<Value>
}