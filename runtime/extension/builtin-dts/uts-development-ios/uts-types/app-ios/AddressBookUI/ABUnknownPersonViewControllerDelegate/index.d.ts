import * as Swift from 'Swift';
import * as AddressBookUI from 'AddressBookUI';

/**
 * The methods you use to respond to events in an unknown person view controller.
 */
export interface ABUnknownPersonViewControllerDelegate<ABUnknownPersonViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Sent when the user selects a property value of the person displayed in a person view controller.
     * @paramLabel _
     * @paramLabel didResolveToPerson
     */
    unknownPersonViewController<ABUnknownPersonViewControllerDelegate>(param1: AddressBookUI.ABUnknownPersonViewController, didResolveToPerson: AnyObject): void;
    /**
     * Sent when the user selects a property value of the person displayed in a person view controller.
     * @paramLabel _
     * @paramLabel shouldPerformDefaultActionForPerson
     * @paramLabel property
     * @paramLabel identifier
     */
    unknownPersonViewController<ABUnknownPersonViewControllerDelegate>(param1: AddressBookUI.ABUnknownPersonViewController, shouldPerformDefaultActionForPerson: AnyObject, property: Swift.Int32, identifier: Swift.Int32): Swift.Bool;
}