import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * An object that collects the changes you want to save to the user's contacts database.   
 */
export class CNSaveRequest extends ObjectiveC.NSObject{
    /**
     * Adds a group to the contact store.
     * @paramLabel _
     * @paramLabel toContainerWithIdentifier
     */
    add(param1: Contacts.CNMutableContact, toContainerWithIdentifier: Swift.String): void;
    /**
     * Updates an existing group in the contact store.
     * @paramLabel _
     */
    update(param1: Contacts.CNMutableContact): void;
    /**
     * Deletes a group from the contact store.
     * @paramLabel _
     */
    delete(param1: Contacts.CNMutableContact): void;
    /**
     * Adds a group to the contact store.
     * @paramLabel _
     * @paramLabel toContainerWithIdentifier
     */
    add(param1: Contacts.CNMutableGroup, toContainerWithIdentifier: Swift.String): void;
    /**
     * Updates an existing group in the contact store.
     * @paramLabel _
     */
    update(param1: Contacts.CNMutableGroup): void;
    /**
     * Deletes a group from the contact store.
     * @paramLabel _
     */
    delete(param1: Contacts.CNMutableGroup): void;
    /**
     * Adds a contact as a member of a group.
     * @paramLabel _
     * @paramLabel to
     */
    addMember(param1: Contacts.CNContact, to: Contacts.CNGroup): void;
    /**
     * Removes a contact as a member of a group.
     * @paramLabel _
     * @paramLabel from
     */
    removeMember(param1: Contacts.CNContact, from: Contacts.CNGroup): void;
    transactionAuthor: Swift.String
    shouldRefetchContacts: Swift.Bool
    constructor();
}