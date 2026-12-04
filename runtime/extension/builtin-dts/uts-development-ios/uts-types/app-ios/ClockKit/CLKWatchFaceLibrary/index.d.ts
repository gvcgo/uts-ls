export * from "./ErrorCode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ClockKit from 'ClockKit';
import * as Foundation from 'Foundation';

/**
 * An object for importing watch faces that the app provides.
 */
export class CLKWatchFaceLibrary extends ObjectiveC.NSObject{
    /**
     * Adds a watch face from the app’s bundle.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    addWatchFace(at: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds a watch face from the app’s bundle.
     * @paramLabel at
     */
    addWatchFace(at: Foundation.URL): void;
    constructor();
    /**
     * The domain for errors while importing watch faces.
     */
    static ErrorDomain: Swift.String
}