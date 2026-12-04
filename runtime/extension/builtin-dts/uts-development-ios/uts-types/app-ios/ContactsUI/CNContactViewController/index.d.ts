import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ContactsUI from 'ContactsUI';
import * as Contacts from 'Contacts';

/**
 * A view controller that displays a new, unknown, or existing contact.
 */
export class CNContactViewController extends UIKit.UIViewController{
    /**
     * Returns the descriptor for all the keys that must be fetched on the contact before setting it on the view controller.
     */
    static descriptorForRequiredKeys(): Contacts.CNKeyDescriptor;
    /**
     * Initializes a view controller for a new contact.
     * @paramLabel for
     */
    constructor(_for: Contacts.CNContact);
    /**
     * Initializes a view controller for a new contact.
     * @paramLabel forUnknownContact
     */
    constructor(forUnknownContact: Contacts.CNContact);
    /**
     * Initializes a view controller for a new contact.
     * @paramLabel forNewContact
     */
    constructor(forNewContact: Contacts.CNContact);
    /**
     * The contact being displayed.
     */
    contact: Contacts.CNContact
    /**
     * The contact property keys to display.
     */
    displayedPropertyKeys: any[]
    /**
     * The delegate to be notified.
     */
    delegate: ContactsUI.CNContactViewControllerDelegate
    /**
     * The contact store from which the contact was fetched or to which it will be saved.
     */
    contactStore: Contacts.CNContactStore
    /**
     * The group in which to add a new contact.
     */
    parentGroup: Contacts.CNGroup
    /**
     * The container in which to add a new contact.
     */
    parentContainer: Contacts.CNContainer
    /**
     * The name to use if the contact has no display name.
     */
    alternateName: Swift.String
    /**
     * The message displayed under the name of the contact.
     */
    message: Swift.String
    /**
     * Determines whether the user can edit the contact’s information.
     */
    allowsEditing: Swift.Bool
    /**
     * Determines whether to display buttons for actions such as sending a text message or initiating a FaceTime call.
     */
    allowsActions: Swift.Bool
    /**
     * Determines whether to display data from contacts that are linked to the contact being displayed.
     */
    shouldShowLinkedContacts: Swift.Bool
    /**
     * Highlights the property of the contact being displayed.
     * @paramLabel withKey
     * @paramLabel identifier
     */
    highlightProperty(withKey: Swift.String, identifier: Swift.String): void;
    /**
     * Initializes a view controller for a new contact.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a view controller for a new contact.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a view controller for a new contact.
     */
    constructor();
}