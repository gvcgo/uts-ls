export * from "./Code"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * Errors returned during the creation or management of a scene.
 */
export class UISceneError{
    _nsError: Foundation.NSError
    /**
     * Creates a scene error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for scene-related errors.
     */
    static errorDomain: Swift.String
    /**
     * An error that indicates multiple scenes aren’t supported.
     */
    static multipleScenesNotSupported: UIKit.UISceneError.Code
    /**
     * An error that indicates the request was denied.
     */
    static requestDenied: UIKit.UISceneError.Code
    /**
     * An error that indicates the geometry request is invalid or unsupported.
     */
    static geometryRequestUnsupported: UIKit.UISceneError.Code
    /**
     * An error that indicates the geometry request is valid but the system denied the request.
     */
    static geometryRequestDenied: UIKit.UISceneError.Code
}