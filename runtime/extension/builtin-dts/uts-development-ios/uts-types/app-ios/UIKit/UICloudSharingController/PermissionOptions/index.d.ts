import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UICloudSharingController{
    /**
     * A set of options that determine the permission options available to the user when viewing the Cloud sharing controller screens.
     */
    export class PermissionOptions{
        /**
         * Creates a new permission option set with the given raw integer value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The option that grants access to anyone who has the share link.
         */
        static allowPublic: UIKit.UICloudSharingController.PermissionOptions
        /**
         * The option that restricts access to people who have been invited.
         */
        static allowPrivate: UIKit.UICloudSharingController.PermissionOptions
        /**
         * The option that gives participants read-only permission to the shared data.
         */
        static allowReadOnly: UIKit.UICloudSharingController.PermissionOptions
        /**
         * The option that gives participants read/write permission to the shared data.
         */
        static allowReadWrite: UIKit.UICloudSharingController.PermissionOptions
    }
}