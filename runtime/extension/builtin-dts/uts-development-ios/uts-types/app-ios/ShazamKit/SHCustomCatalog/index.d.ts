import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as ShazamKit from 'ShazamKit';

/**
 * An object for storing the reference signatures for custom audio recordings and their associated metadata.
 */
export class SHCustomCatalog extends ShazamKit.SHCatalog{
    /**
     * Adds a reference signature and its associated metadata to a catalog.
     * @paramLabel _
     * @paramLabel representing
     */
    addReferenceSignature(param1: ShazamKit.SHSignature, representing: ShazamKit.SHMediaItem[]): void;
    /**
     * Loads a saved custom catalog from a file.
     * @paramLabel from
     */
    add(from: Foundation.URL): void;
    /**
     * Saves the custom catalog to a local file.
     * @paramLabel to
     */
    write(to: Foundation.URL): void;
    /**
     * Creates a new custom catalog object for storing reference audio signatures and their associated metadata.
     */
    constructor();
}