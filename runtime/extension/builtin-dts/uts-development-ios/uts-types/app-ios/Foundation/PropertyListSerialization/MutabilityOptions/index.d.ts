import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PropertyListSerialization{
    /**
     * These constants specify mutability options in property lists.
     */
    export class MutabilityOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Causes the returned property list to have mutable containers but immutable leaves.
         */
        static mutableContainers: Foundation.PropertyListSerialization.MutabilityOptions
        /**
         * Causes the returned property list to have mutable containers and leaves.
         */
        static mutableContainersAndLeaves: Foundation.PropertyListSerialization.MutabilityOptions
    }
}