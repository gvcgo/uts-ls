import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UISceneSession{
    /**
     * Constants that indicate the possible roles for a scene.
     */
    export class Role{
        /**
         * Creates a scene role with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A scene that displays interactive windows on the device’s built-in display or an externally connected display.
         */
        static windowApplication: UIKit.UISceneSession.Role
        /**
         * A scene that displays noninteractive windows on an externally connected display.
         */
        static windowExternalDisplayNonInteractive: UIKit.UISceneSession.Role
        /**
         * A scene that displays noninteractive windows on an externally connected display.
         */
        static windowExternalDisplay: UIKit.UISceneSession.Role
    }
}