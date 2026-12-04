export * from "./Code"

import * as Swift from 'Swift';
import * as AVKit from 'AVKit';
import * as Foundation from 'Foundation';

/**
 * A structure that represents a framework error.
 */
export class AVKitError{
    _nsError: Foundation.NSError
    /**
     * Creates an error code with a code and custom user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain of this error.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error.
     */
    static unknown: AVKit.AVKitError.Code
    /**
     * The system failed to start Picture in Picture.
     */
    static pictureInPictureStartFailed: AVKit.AVKitError.Code
}