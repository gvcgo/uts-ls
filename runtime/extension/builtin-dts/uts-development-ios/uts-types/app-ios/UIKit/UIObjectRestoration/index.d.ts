import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface that restoration classes use to restore preserved objects. 
 */
export interface UIObjectRestoration<UIObjectRestoration>{
    /**
     * Requests the object that corresponds to the specified identifier information.
     * @paramLabel withRestorationIdentifierPath
     * @paramLabel coder
     */
}

export namespace UIObjectRestoration{
    export function object<UIObjectRestoration>(withRestorationIdentifierPath: Swift.String[], coder: Foundation.NSCoder): UIKit.UIStateRestoring;
}