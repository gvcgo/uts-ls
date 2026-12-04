import * as Swift from 'Swift';

/**
 * Represents a raw or compressed file, such as a resource asset file in your app’s bundle.
 */
export interface MTLIOFileHandle<MTLIOFileHandle> extends NSObjectProtocol{
    /**
     * An optional name for the file that the handle represents.
     */
    label: Swift.String
}