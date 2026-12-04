export namespace NSDictionary{
    /**
     * A class that you use to provide members of a dictionary, one-by-one.
     */
    export class Iterator{
        /**
         * Returns the next key-value pair of a dictionary object as a tuple.
         */
        next(): [any, any];
    }
}