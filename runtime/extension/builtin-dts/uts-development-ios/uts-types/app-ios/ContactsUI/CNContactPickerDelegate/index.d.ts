import * as Contacts from 'Contacts';
import * as ContactsUI from 'ContactsUI';

/**
 * The methods that you implement to respond to contact-picker user events.
 */
export interface CNContactPickerDelegate<CNContactPickerDelegate> extends NSObjectProtocol{
    /**
     * In iOS, called when the user taps Cancel.
     * @paramLabel _
     */
    contactPickerDidCancel<CNContactPickerDelegate>(param1: ContactsUI.CNContactPickerViewController): void;
    /**
     * Called after contact properties have been selected by the user.
     * @paramLabel _
     * @paramLabel didSelect
     */
    contactPicker<CNContactPickerDelegate>(param1: ContactsUI.CNContactPickerViewController, didSelect: Contacts.CNContact): void;
    /**
     * Called after contact properties have been selected by the user.
     * @paramLabel _
     * @paramLabel didSelect
     */
    contactPicker<CNContactPickerDelegate>(param1: ContactsUI.CNContactPickerViewController, didSelect: Contacts.CNContactProperty): void;
    /**
     * Called after contact properties have been selected by the user.
     * @paramLabel _
     * @paramLabel didSelect
     */
    contactPicker<CNContactPickerDelegate>(param1: ContactsUI.CNContactPickerViewController, didSelect: Contacts.CNContact[]): void;
    /**
     * Called after contact properties have been selected by the user.
     * @paramLabel _
     * @paramLabel didSelectContactProperties
     */
    contactPicker<CNContactPickerDelegate>(param1: ContactsUI.CNContactPickerViewController, didSelectContactProperties: Contacts.CNContactProperty[]): void;
}