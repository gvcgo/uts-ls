import * as Swift from 'Swift';

export namespace SectionedFetchResults{
    /**
     * A collection of fetched results that share a specified identifier.
     */
    export class Section<SectionIdentifier, Result>{
        /**
         * The index of the first entity in the section.
         */
        startIndex: Swift.Int
        /**
         * The index that’s one greater than that of the last entity in the
 
section.
         */
        endIndex: Swift.Int
        /**
         * The stable identity of the entity associated with this instance.
         */
        id: SectionIdentifier
    }
}