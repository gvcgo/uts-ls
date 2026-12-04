import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIApplication{
    /**
     * The keys you use to access values in the launch options dictionary that the system passes to your app at initialization.
     */
    export class LaunchOptionsKey{
        /**
         * Creates a launch options key with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key indicating that the app was launched so that it could open the specified URL.  
         */
        static url: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that another app requested the launch of your app.  
         */
        static sourceApplication: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that a remote notification is available for the app to process.
         */
        static remoteNotification: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app was launched to handle a local notification. 
         */
        static localNotification: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the URL passed to your app contained custom annotation data from the source app.
         */
        static annotation: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app was launched to handle an incoming location event. 
         */
        static location: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app was launched to process newly downloaded Newsstand assets.
         */
        static newsstandDownloads: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app was relaunched to handle Bluetooth-related events.
         */
        static bluetoothCentrals: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app should continue actions associated with its Bluetooth peripheral objects.
         */
        static bluetoothPeripherals: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app was launched in response to the user selecting a Home screen quick action.
         */
        static shortcutItem: UIKit.UIApplication.LaunchOptionsKey
        static eventAttribution: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating a dictionary associated with an activity that the user wants to continue. 
         */
        static userActivityDictionary: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating the type of user activity that the user wants to continue.
         */
        static userActivityType: UIKit.UIApplication.LaunchOptionsKey
        /**
         * A key indicating that the app received a CloudKit share invitation.
         */
        static cloudKitShareMetadata: UIKit.UIApplication.LaunchOptionsKey
    }
}