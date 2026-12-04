import * as AddressBookUI from 'AddressBookUI';
import * as Swift from 'Swift';

/**
 * The 
 protocol declares the interface that must be implemented by 
 delegates.
 */
export interface ABPersonViewControllerDelegate<ABPersonViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Sent when the user selects a property value of the person displayed in a person view controller.
     * @paramLabel _
     * @paramLabel shouldPerformDefaultActionForPerson
     * @paramLabel property
     * @paramLabel identifier
     */
    personViewController<ABPersonViewControllerDelegate>(param1: AddressBookUI.ABPersonViewController, shouldPerformDefaultActionForPerson: AnyObject, property: Swift.Int32, identifier: Swift.Int32): Swift.Bool;
}