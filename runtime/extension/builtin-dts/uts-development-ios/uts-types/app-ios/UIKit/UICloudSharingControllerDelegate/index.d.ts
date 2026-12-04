import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The protocol you implement to provide additional information to, and receive notifications from, the CloudKit sharing controller.
 */
export interface UICloudSharingControllerDelegate<UICloudSharingControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the CloudKit sharing controller failed to save the share record.
     * @paramLabel _
     * @paramLabel failedToSaveShareWithError
     */
    cloudSharingController<UICloudSharingControllerDelegate>(param1: UIKit.UICloudSharingController, failedToSaveShareWithError: Error): void;
    /**
     * Asks the delegate for the title to display on the invitation screen.
     * @paramLabel for
     */
    itemTitle<UICloudSharingControllerDelegate>(_for: UIKit.UICloudSharingController): Swift.String;
    /**
     * Asks the delegate for the thumbnail image data to display on the invitation.
     * @paramLabel for
     */
    itemThumbnailData<UICloudSharingControllerDelegate>(_for: UIKit.UICloudSharingController): Foundation.Data;
    /**
     * Asks the delegate for the Uniform Type Identifier (UTI) of the item.
     * @paramLabel for
     */
    itemType<UICloudSharingControllerDelegate>(_for: UIKit.UICloudSharingController): Swift.String;
    /**
     * Tells the delegate that the CloudKit sharing controller saved the share record.
     * @paramLabel _
     */
    cloudSharingControllerDidSaveShare<UICloudSharingControllerDelegate>(param1: UIKit.UICloudSharingController): void;
    /**
     * Tells the delegate that the user has stopped sharing the record.
     * @paramLabel _
     */
    cloudSharingControllerDidStopSharing<UICloudSharingControllerDelegate>(param1: UIKit.UICloudSharingController): void;
}