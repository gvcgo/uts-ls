import * as ARKit from 'ARKit';

/**
 * Support for custom anchor subclasses.
 */
export interface ARAnchorCopying<ARAnchorCopying> extends NSCopying{
    /**
     * Initializes a new anchor by copying custom information from another anchor.
     * @paramLabel anchor
     */
    constructor<ARAnchorCopying>(anchor: ARKit.ARAnchor);
}