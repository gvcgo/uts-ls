import * as Contacts from 'Contacts';
import * as ContactsUI from 'ContactsUI';
import * as Swift from 'Swift';

/**
 * Methods you use to respond to user interactions with a contact view controller. 
 */
export interface CNContactViewControllerDelegate<CNContactViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Called when the view has been presented.
     * @paramLabel _
     * @paramLabel shouldPerformDefaultActionFor
     */
    contactViewController<CNContactViewControllerDelegate>(param1: ContactsUI.CNContactViewController, shouldPerformDefaultActionFor: Contacts.CNContactProperty): Swift.Bool;
    /**
     * Called when the view has been presented.
     * @paramLabel _
     * @paramLabel didCompleteWith
     */
    contactViewController<CNContactViewControllerDelegate>(param1: ContactsUI.CNContactViewController, didCompleteWith: Contacts.CNContact): void;
}