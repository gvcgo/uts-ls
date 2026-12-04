export * from "./Code"

import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as Foundation from 'Foundation';

/**
 * Information about a Core ML model error.
 */
export class MLModelError{
    _nsError: Foundation.NSError
    /**
     * Creates a model error with an error code.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The current model error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error code for runtime issues that don’t apply to the other error codes.
     */
    static generic: CoreML.MLModelError.Code
    /**
     * An error code for problems related to model features.
     */
    static featureType: CoreML.MLModelError.Code
    /**
     * An error code for problems related to the system’s input or output.
     */
    static io: CoreML.MLModelError.Code
    /**
     * An error code for problems related to custom layers.
     */
    static customLayer: CoreML.MLModelError.Code
    /**
     * An error code for problems related to custom models.
     */
    static customModel: CoreML.MLModelError.Code
    /**
     * An error code for problems related to on-device model updates.
     */
    static update: CoreML.MLModelError.Code
    /**
     * An error code for problems related to model parameters.
     */
    static parameters: CoreML.MLModelError.Code
    /**
     * An error code for problems related to retrieving a model’s decryption key.
     */
    static modelDecryptionKeyFetch: CoreML.MLModelError.Code
    /**
     * An error code for problems related to decrypting models.
     */
    static modelDecryption: CoreML.MLModelError.Code
    /**
     * An error code for problems related to retrieving a model collection from the deployment system.
     */
    static modelCollection: CoreML.MLModelError.Code
}