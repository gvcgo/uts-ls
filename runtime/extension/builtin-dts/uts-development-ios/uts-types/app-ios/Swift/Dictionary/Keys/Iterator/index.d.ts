import * as Swift from 'Swift';

export namespace Dictionary{
    export namespace Keys{
        export class Iterator<Key, Value>{
            next<Key, Value>(): Key;
        }
    }
}