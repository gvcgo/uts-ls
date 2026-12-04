import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';
import * as Second from 'Second';
import * as First from 'First';

export namespace SimultaneousGesture{
    export class Value<First, Second>{
        first: First.Value
        second: Second.Value
        /**
         * @paramLabel into
         */
        hash<First, Second, First.Value, Second.Value>(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}