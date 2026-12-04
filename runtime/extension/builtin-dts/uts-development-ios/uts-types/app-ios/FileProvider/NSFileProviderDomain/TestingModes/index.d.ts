import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

export namespace NSFileProviderDomain{
    /**
     * Modes that modify the system’s behavior while testing.
     */
    export class TestingModes{
        /**
         * Returns a newly-created testing mode.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A testing mode that automatically enables the domain.
         */
        static alwaysEnabled: FileProvider.NSFileProviderDomain.TestingModes
        /**
         * A testing mode where the extension can deterministically test asynchronous operations.
         */
        static interactive: FileProvider.NSFileProviderDomain.TestingModes
    }
}