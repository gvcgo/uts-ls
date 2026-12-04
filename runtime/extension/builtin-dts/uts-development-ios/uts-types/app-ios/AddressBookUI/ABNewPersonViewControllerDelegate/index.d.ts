import * as AddressBookUI from 'AddressBookUI';

/**
 * The 
 protocol declares the interface that 
 delegates must implement.
 */
export interface ABNewPersonViewControllerDelegate<ABNewPersonViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Sent when the user taps Save or Cancel. If the user tapped Save, the current address book has been saved to the Address Book database.
     * @paramLabel _
     * @paramLabel didCompleteWithNewPerson
     */
    newPersonViewController<ABNewPersonViewControllerDelegate>(param1: AddressBookUI.ABNewPersonViewController, didCompleteWithNewPerson: AnyObject): void;
}