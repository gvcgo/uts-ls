import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * Provides an interface to the user’s library of passes.
 */
export class PKPassLibrary extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value that indicates whether the pass library is available.
     */
    static isPassLibraryAvailable(): Swift.Bool;
    /**
     * Prevents the iOS device from automatically displaying the Apple Pay interface.
     * @paramLabel responseHandler
     */
    static requestAutomaticPassPresentationSuppression(responseHandler: (param0: (PassKit.PKAutomaticPassPresentationSuppressionResult))=> void): Swift.Int;
    /**
     * Reenables the automatic display of the Apple Pay interface.
     * @paramLabel withRequestToken
     */
    static endAutomaticPassPresentationSuppression(withRequestToken: Swift.Int): void;
    /**
     * Returns a Boolean value that indicates whether the system suppresses the automatic presentation of Apple Pay passes.
     */
    static isSuppressingAutomaticPassPresentation(): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the device supports adding payment passes.
     */
    static isPaymentPassActivationAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the device supports adding payment passes.
     */
    isPaymentPassActivationAvailable(): Swift.Bool;
    /**
     * A Boolean value that indicates whether the device supports creating Secure Element passes.
     */
    isSecureElementPassActivationAvailable: Swift.Bool
    /**
     * Returns the passes of the specified pass type.
     */
    passes(): PassKit.PKPass[];
    /**
     * Returns the pass with the specified pass type identifier and serial number.
     * @paramLabel withPassTypeIdentifier
     * @paramLabel serialNumber
     */
    pass(withPassTypeIdentifier: Swift.String, serialNumber: Swift.String): PassKit.PKPass;
    /**
     * Returns the passes of the specified pass type.
     * @paramLabel of
     */
    passes(of: PassKit.PKPassType): PassKit.PKPass[];
    /**
     * Returns a list of passes from a remote device.
     */
    remotePaymentPasses(): PassKit.PKPaymentPass[];
    /**
     * The Secure Element passes that PassKit stores on paired devices.
     */
    remoteSecureElementPasses: PassKit.PKSecureElementPass[]
    /**
     * Removes the pass from the user’s pass library.
     * @paramLabel _
     */
    removePass(param1: PassKit.PKPass): void;
    /**
     * Returns a Boolean value that indicates whether the user’s pass library contains the specified pass.
     * @paramLabel _
     */
    containsPass(param1: PassKit.PKPass): Swift.Bool;
    /**
     * Replaces a pass in the user’s pass library with the specified pass.
     * @paramLabel with
     */
    replacePass(_with: PassKit.PKPass): Swift.Bool;
    /**
     * Presents a user interface for adding multiple passes at once.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    addPasses(param1: PassKit.PKPass[], withCompletionHandler: (param0: (PassKit.PKPassLibraryAddPassesStatus))=> void): void;
    /**
     * Presents a user interface for adding multiple passes at once.
     * @paramLabel _
     */
    addPasses(param1: PassKit.PKPass[]): PassKit.PKPassLibraryAddPassesStatus;
    /**
     * Opens the user interface to set up credit cards for Apple Pay.
     */
    openPaymentSetup(): void;
    /**
     * Presents the payment pass for use in-store.
     * @paramLabel _
     */
    present(param1: PassKit.PKPaymentPass): void;
    /**
     * Presents the payment pass for use in-store.
     * @paramLabel _
     */
    present(param1: PassKit.PKSecureElementPass): void;
    /**
     * A Boolean value that indicates whether the app can add a card to Apple Pay for the provided primary account identifier.
     * @paramLabel withPrimaryAccountIdentifier
     */
    canAddPaymentPass(withPrimaryAccountIdentifier: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether PassKit can add a Secure Element pass for the specified account.
     * @paramLabel primaryAccountIdentifier
     */
    canAddSecureElementPass(primaryAccountIdentifier: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the library can add FeliCa™ passes.
     */
    canAddFelicaPass(): Swift.Bool;
    /**
     * Activates a payment pass using the provided activation code.
     * @paramLabel _
     * @paramLabel withActivationData
     * @paramLabel completion
     */
    activate(param1: PassKit.PKPaymentPass, withActivationData: Foundation.Data, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Activates a payment pass using the provided activation code.
     * @paramLabel _
     * @paramLabel withActivationCode
     * @paramLabel completion
     */
    activate(param1: PassKit.PKPaymentPass, withActivationCode: Swift.String, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Activates a payment pass using the provided activation code.
     * @paramLabel _
     * @paramLabel activationData
     * @paramLabel completion
     */
    activate(param1: PassKit.PKSecureElementPass, activationData: Foundation.Data, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Activates a payment pass using the provided activation code.
     * @paramLabel _
     * @paramLabel activationData
     */
    activate(param1: PassKit.PKSecureElementPass, activationData: Foundation.Data): Swift.Bool;
    /**
     * Signs an opaque value using a cryptographic signature.
     * @paramLabel _
     * @paramLabel using
     * @paramLabel completion
     */
    sign(param1: Foundation.Data, using: PassKit.PKSecureElementPass, completion: (param0: [Foundation.Data, Foundation.Data, Error])=> void): void;
    /**
     * Signs an opaque value using a cryptographic signature.
     * @paramLabel _
     * @paramLabel using
     */
    sign(param1: Foundation.Data, using: PassKit.PKSecureElementPass): [Foundation.Data, Foundation.Data];
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    encryptedServiceProviderData(_for: PassKit.PKSecureElementPass, completion: (param0: [, Error])=> void): void;
    /**
     * @paramLabel for
     */
    encryptedServiceProviderData(_for: PassKit.PKSecureElementPass): ;
    /**
     * Calls a completion handler that returns the custom data for a Secure Element pass.
     * @paramLabel for
     * @paramLabel completion
     */
    serviceProviderData(_for: PassKit.PKSecureElementPass, completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Calls a completion handler that returns the custom data for a Secure Element pass.
     * @paramLabel for
     */
    serviceProviderData(_for: PassKit.PKSecureElementPass): Foundation.Data;
    constructor();
}