import * as StoreKit from 'StoreKit';

/**
 * A protocol that defines the methods a cloud service setup view controller can use to get the status of the view, including when it is dismissed.
 */
export interface SKCloudServiceSetupViewControllerDelegate<SKCloudServiceSetupViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the cloud service setup view controller was dismissed.
     * @paramLabel _
     */
    cloudServiceSetupViewControllerDidDismiss<SKCloudServiceSetupViewControllerDelegate>(param1: StoreKit.SKCloudServiceSetupViewController): void;
}