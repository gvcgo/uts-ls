import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 *  Identifiers for the available messages the setup view can present to the user.
 */
export class SKCloudServiceSetupMessageIdentifier{
    /**
     * Initializes a cloud service setup message identifier based on the provided raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Message identifier for joining.
     */
    static join: StoreKit.SKCloudServiceSetupMessageIdentifier
    /**
     * Message identifier for connecting.
     */
    static connect: StoreKit.SKCloudServiceSetupMessageIdentifier
    /**
     * Message identifier for adding music.
     */
    static addMusic: StoreKit.SKCloudServiceSetupMessageIdentifier
    /**
     * Message identifier for playing music.
     */
    static playMusic: StoreKit.SKCloudServiceSetupMessageIdentifier
}