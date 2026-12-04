import * as Swift from 'Swift';

export namespace MTKTextureLoader{
    /**
     * Errors returned by the texture loader.
     */
    export class Error{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The error domain used by 
 when returning texture loading errors.
         */
        static domain: Error
        /**
         * The key used to retrieve an error string from an error object’s 
 dictionary.
         */
        static key: Error
    }
}