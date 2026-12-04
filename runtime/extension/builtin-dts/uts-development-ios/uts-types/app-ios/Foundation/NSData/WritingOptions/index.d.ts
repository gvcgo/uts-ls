import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSData{
    /**
     * Options for methods used to write data objects.
     */
    export class WritingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option to write data to an auxiliary file first and then replace the original file with the auxiliary file when the write completes.
         */
        static atomic: Foundation.NSData.WritingOptions
        /**
         * An option that attempts to write data to a file and fails with an error if the destination file already exists.
         */
        static withoutOverwriting: Foundation.NSData.WritingOptions
        /**
         * An option to not encrypt the file when writing it out.
         */
        static noFileProtection: Foundation.NSData.WritingOptions
        /**
         * An option to make the file accessible only while the device is unlocked. 
         */
        static completeFileProtection: Foundation.NSData.WritingOptions
        /**
         * An option to allow the file to be accessible while the device is unlocked or the file is already open.
         */
        static completeFileProtectionUnlessOpen: Foundation.NSData.WritingOptions
        /**
         * An option to allow the file to be accessible after a user first unlocks the device.
         */
        static completeFileProtectionUntilFirstUserAuthentication: Foundation.NSData.WritingOptions
        /**
         * An option the system uses when determining the file protection options that the system assigns to the data.
         */
        static fileProtectionMask: Foundation.NSData.WritingOptions
        /**
         * An option that attempts to write data to an auxiliary file first and then exchange the files.
         */
        static atomicWrite: Foundation.NSData.WritingOptions
    }
}