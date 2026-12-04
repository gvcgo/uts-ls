import * as Swift from 'Swift';

export namespace Dictionary{
    export namespace Values{
        export class Iterator<Key, Value>{
            next<Key, Value>(): Value;
        }
    }
}