import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as ContactsUI from 'ContactsUI';
import * as Swift from 'Swift';

/**
 * A view controller that displays an interface for picking contacts.
 */
export class CNContactPickerViewController extends UIKit.UIViewController{
    /**
     * The 
 property keys to display in the contact detail card.
     */
    displayedPropertyKeys: Swift.String[]
    /**
     * The delegate to be notified when the user selects a contact or a property.
     */
    delegate: ContactsUI.CNContactPickerDelegate
    /**
     * A predicate to determine the contact selectability in the list of contacts.
     */
    predicateForEnablingContact: Foundation.NSPredicate
    /**
     * A predicate to control the return of the selected contact.
     */
    predicateForSelectionOfContact: Foundation.NSPredicate
    /**
     * A predicate to control the properties of the selected contact.
     */
    predicateForSelectionOfProperty: Foundation.NSPredicate
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}