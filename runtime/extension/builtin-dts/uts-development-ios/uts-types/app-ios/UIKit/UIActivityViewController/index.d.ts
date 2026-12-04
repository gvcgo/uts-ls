import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that you use to offer standard services from your app. 
 */
export class UIActivityViewController extends UIKit.UIViewController{
    /**
     * Initializes a new activity view controller object that acts on the specified configuration. 
     * @paramLabel activityItems
     * @paramLabel applicationActivities
     */
    constructor(activityItems: any[], applicationActivities: UIKit.UIActivity[]);
    /**
     * The completion handler to execute after the activity view controller is dismissed.
     */
    completionHandler: (param0: [UIKit.UIActivity.ActivityType, Swift.Bool])=> void
    /**
     * The completion handler to execute after the activity view controller is dismissed.
     */
    completionWithItemsHandler: (param0: [UIKit.UIActivity.ActivityType, Swift.Bool, any[], Error])=> void
    /**
     * The list of services that should not be displayed.
     */
    excludedActivityTypes: UIKit.UIActivity.ActivityType[]
    allowsProminentActivity: Swift.Bool
    /**
     * Initializes a new activity view controller object that acts on the specified configuration. 
     * @paramLabel activityItemsConfiguration
     */
    constructor(activityItemsConfiguration: UIKit.UIActivityItemsConfigurationReading);
}