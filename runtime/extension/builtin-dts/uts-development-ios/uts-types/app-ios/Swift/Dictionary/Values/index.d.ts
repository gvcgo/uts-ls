export * from "./Iterator"

import * as Swift from 'Swift';

export namespace Dictionary{
    /**
     * A view of a dictionary’s values.
     */
    export class Values<Key, Value>{
        startIndex: Swift.Dictionary
        endIndex: Swift.Dictionary
        /**
         * @paramLabel after
         */
        index<Key, Value>(after: Swift.Dictionary): Swift.Dictionary;
        /**
         * @paramLabel after
         */
        formIndex<Key, Value>(after: Swift.Dictionary): void;
        count: Swift.Int
        isEmpty: Swift.Bool
        description: Swift.String
        debugDescription: Swift.String
        /**
         * @paramLabel _
         * @paramLabel _
         */
        swapAt<Key, Value>(param1: Swift.Dictionary, param2: Swift.Dictionary): void;
        makeIterator<Key, Value>(): Swift.Dictionary;
    }
}