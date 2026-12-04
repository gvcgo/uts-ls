import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FileManager{
    /**
     * Options for enumerating mounted volumes with the 
 method.
     */
    export class VolumeEnumerationOptions{
        /**
         * Create a volume enumeration options value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The enumeration skips hidden volumes.
         */
        static skipHiddenVolumes: Foundation.FileManager.VolumeEnumerationOptions
        /**
         * The enumeration produces file reference URLs rather than path-based URLs.
         */
        static produceFileReferenceURLs: Foundation.FileManager.VolumeEnumerationOptions
    }
}