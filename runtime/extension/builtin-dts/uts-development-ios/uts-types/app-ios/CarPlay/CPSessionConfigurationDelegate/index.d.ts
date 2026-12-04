import * as CarPlay from 'CarPlay';

/**
 * A protocol for receiving notifications about changes to vehicle properties and configuration.
 */
export interface CPSessionConfigurationDelegate<CPSessionConfigurationDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the system changed keyboard or list limits on the user interface.
     * @paramLabel _
     * @paramLabel limitedUserInterfacesChanged
     */
    sessionConfiguration<CPSessionConfigurationDelegate>(param1: CarPlay.CPSessionConfiguration, limitedUserInterfacesChanged: CarPlay.CPLimitableUserInterface): void;
    /**
     * Tells the delegate that the system changed keyboard or list limits on the user interface.
     * @paramLabel _
     * @paramLabel contentStyleChanged
     */
    sessionConfiguration<CPSessionConfigurationDelegate>(param1: CarPlay.CPSessionConfiguration, contentStyleChanged: CarPlay.CPContentStyle): void;
}