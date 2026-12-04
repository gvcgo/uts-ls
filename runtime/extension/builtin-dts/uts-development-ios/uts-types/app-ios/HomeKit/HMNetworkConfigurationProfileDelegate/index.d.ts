import * as HomeKit from 'HomeKit';

/**
 * An interface that your app adopts to receive notifications about changes in the state of network access.
 */
export interface HMNetworkConfigurationProfileDelegate<HMNetworkConfigurationProfileDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the network access mode has changed.
     * @paramLabel _
     */
    profileDidUpdateNetworkAccessMode<HMNetworkConfigurationProfileDelegate>(param1: HomeKit.HMNetworkConfigurationProfile): void;
}