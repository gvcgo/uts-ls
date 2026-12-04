import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSData{
    /**
     * Options for method used to search data objects. 
     */
    export class SearchOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Search from the end of the data object.
         */
        static backwards: Foundation.NSData.SearchOptions
        /**
         * Search is limited to start (or end, if searching backwards) of the data object.
         */
        static anchored: Foundation.NSData.SearchOptions
    }
}