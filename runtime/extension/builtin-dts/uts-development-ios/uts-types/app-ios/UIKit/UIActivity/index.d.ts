export * from "./Category"
export * from "./ActivityType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An abstract class that you subclass to implement app-specific services.
 */
export class UIActivity extends ObjectiveC.NSObject{
    /**
     * The category of the activity, which may be used to group activities in the UI.
     */
    static activityCategory: UIKit.UIActivity.Category
    /**
     * The type of service being provided.
     */
    activityType: UIKit.UIActivity.ActivityType
    /**
     * A user-readable string that describes the service.
     */
    activityTitle: Swift.String
    /**
     * An image that identifies the service to the user.
     */
    activityImage: UIKit.UIImage
    /**
     * Queries whether the service can act on the specified data items.
     * @paramLabel withActivityItems
     */
    canPerform(withActivityItems: any[]): Swift.Bool;
    /**
     * Prepares your service to act on the specified data.
     * @paramLabel withActivityItems
     */
    prepare(withActivityItems: any[]): void;
    /**
     * The view controller to present to the user.
     */
    activityViewController: UIKit.UIViewController
    /**
     * Performs the service when no custom view controller is provided.
     */
    perform(): void;
    /**
     * Notifies the system that your activity object has completed its work.
     * @paramLabel _
     */
    activityDidFinish(param1: Swift.Bool): void;
    constructor();
}