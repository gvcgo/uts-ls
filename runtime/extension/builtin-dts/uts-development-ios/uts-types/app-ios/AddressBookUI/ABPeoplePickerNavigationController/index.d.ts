import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AddressBookUI from 'AddressBookUI';

/**
 * The 
 class (whose instances are known as 
) implements a view controller that manages a set of views that allow the user to select a contact or one of its contact-information items from an address book.
 */
export class ABPeoplePickerNavigationController extends UIKit.UINavigationController{
    /**
     * The people-picker navigation controller delegate.
     */
    peoplePickerDelegate: AddressBookUI.ABPeoplePickerNavigationControllerDelegate
    /**
     * The properties (such as name or telephone number) the picker displays when it shows a person.
     */
    displayedProperties: Foundation.NSNumber[]
    /**
     * Optional; the address book from which to obtain the list of contacts.
     */
    addressBook: AnyObject
    /**
     * Optionally determines if a person can be selected.
     */
    predicateForEnablingPerson: Foundation.NSPredicate
    /**
     * Optionally determines if a selected person should be returned to the app or displayed.
     */
    predicateForSelectionOfPerson: Foundation.NSPredicate
    /**
     * Optionally determines if a selected property should be returned to the app or if the default action for the property should be performed
     */
    predicateForSelectionOfProperty: Foundation.NSPredicate
    /**
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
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