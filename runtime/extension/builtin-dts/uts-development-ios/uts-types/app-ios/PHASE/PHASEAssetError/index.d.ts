export * from "./Code"

import * as Swift from 'Swift';
import * as PHASE from 'PHASE';
import * as Foundation from 'Foundation';

/**
 * An asset error that PHASE reports.
 */
export class PHASEAssetError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A unique error domain for PHASE assets. 
     */
    static errorDomain: Swift.String
    /**
     * An error that indicates an asset failed to load.
     */
    static failedToLoad: PHASE.PHASEAssetError.Code
    /**
     * An error that indicates an asset registry call references an invalid engine.
     */
    static invalidEngineInstance: PHASE.PHASEAssetError.Code
    /**
     * An error that indicates an asset registry call contains invalid data.
     */
    static badParameters: PHASE.PHASEAssetError.Code
    /**
     * An error the asset registry throws when the app registers an asset twice by the same name.
     */
    static alreadyExists: PHASE.PHASEAssetError.Code
    /**
     * An error the asset registry throws when an unspecified problem occurs.
     */
    static generalError: PHASE.PHASEAssetError.Code
    /**
     * An error the framework throws when an asset depletes system memory.
     */
    static memoryAllocation: PHASE.PHASEAssetError.Code
}