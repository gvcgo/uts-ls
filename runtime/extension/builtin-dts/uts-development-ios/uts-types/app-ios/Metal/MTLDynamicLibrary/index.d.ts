import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A dynamically linkable representation of compiled shader code for a specific Metal device object.
 */
export interface MTLDynamicLibrary<MTLDynamicLibrary> extends NSObjectProtocol{
    /**
     * A string that identifies the library.
     */
    label: Swift.String
    /**
     * The Metal device object that created the dynamic library.
     */
    device: Metal.MTLDevice
    /**
     * A file path for this dynamic library.
     */
    installName: Swift.String
    /**
     * Writes the contents of the dynamic library to a file.
     * @paramLabel to
     */
    serialize<MTLDynamicLibrary>(to: Foundation.URL): void;
}