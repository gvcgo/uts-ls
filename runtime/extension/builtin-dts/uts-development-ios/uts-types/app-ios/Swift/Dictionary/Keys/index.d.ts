export * from "./Iterator"

import * as Swift from 'Swift';

export namespace Dictionary{
    /**
     * A view of a dictionary’s keys.
     */
    export class Keys<Key, Value>{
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
        makeIterator<Key, Value>(): Swift.Dictionary;
    }
}