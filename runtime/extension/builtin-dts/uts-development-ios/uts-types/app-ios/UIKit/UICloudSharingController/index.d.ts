export * from "./PermissionOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A view controller that presents standard screens for adding and removing people from a CloudKit share record.
 */
export class UICloudSharingController extends UIKit.UIViewController{
    /**
     * A reference to an object that conforms to the CloudKit sharing controller delegate protocol.
     */
    delegate: UIKit.UICloudSharingControllerDelegate
    /**
     * A combination of permission and access options made available to the user when viewing screens presented by the CloudKit sharing controller.
     */
    availablePermissions: UIKit.UICloudSharingController.PermissionOptions
    /**
     * The activity item object that can be used by an activity view controller.
     */
    activityItemSource(): UIKit.UIActivityItemSource;
    /**
     * Initializes the CloudKit sharing view controller with a CloudKit share record and container to manage participants and restrictions. 
     */
    constructor();
}