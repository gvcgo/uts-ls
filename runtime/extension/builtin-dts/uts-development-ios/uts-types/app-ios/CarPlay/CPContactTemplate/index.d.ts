import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays information about a person or a business.
 */
export class CPContactTemplate extends CarPlay.CPTemplate{
    /**
     * Creates a contact template that displays the provided contact.
     * @paramLabel contact
     */
    constructor(contact: CarPlay.CPContact);
    /**
     * The contact that the template displays.
     */
    contact: CarPlay.CPContact
}