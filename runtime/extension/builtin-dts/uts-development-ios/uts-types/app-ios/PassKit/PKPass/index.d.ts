import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * An object that represents a single pass.
 */
export class PKPass extends PassKit.PKObject{
    /**
     * Creates a pass using the data you provide.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * The pass’s type.
     */
    passType: PassKit.PKPassType
    /**
     * The underlying payment pass.
     */
    paymentPass: PassKit.PKPaymentPass
    /**
     * The pass that contains an accompanying credential that the device stores in the Secure Element.
     */
    secureElementPass: PassKit.PKSecureElementPass
    /**
     * A value that uniquely identifies the pass.
     */
    serialNumber: Swift.String
    /**
     * The pass’s pass type identifier.
     */
    passTypeIdentifier: Swift.String
    /**
     * The URL for the web service.
     */
    webServiceURL: Foundation.URL
    /**
     * The token for authenticating update requests.
     */
    authenticationToken: Swift.String
    /**
     * The pass icon.
     */
    icon: UIKit.UIImage
    /**
     * The localized name for the pass’s template.
     */
    localizedName: Swift.String
    /**
     * The pass’s localized description.
     */
    localizedDescription: Swift.String
    /**
     * The name of the organization that creates the pass.
     */
    organizationName: Swift.String
    /**
     * The date when the pass is most likely to be useful or necessary.
     */
    relevantDate: Foundation.Date
    /**
     * Developer-specific custom data.
     */
    userInfo: 
    /**
     * The URL that opens the pass in the Wallet app.
     */
    passURL: Foundation.URL
    /**
     * A Boolean value that indicates whether the pass is on a paired device, such as an Apple Watch.
     */
    isRemotePass: Swift.Bool
    /**
     * The name of the device that hosts the pass.
     */
    deviceName: Swift.String
    /**
     * Returns the localized value for a specified field of the pass.
     * @paramLabel forFieldKey
     */
    localizedValue(forFieldKey: Swift.String): any;
    /**
     * Creates a pass using the data you provide.
     */
    constructor();
}