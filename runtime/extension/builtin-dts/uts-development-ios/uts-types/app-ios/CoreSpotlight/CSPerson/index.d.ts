import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * An object representing a person in the context of search results. 
 */
export class CSPerson extends ObjectiveC.NSObject{
    /**
     * Returns a new 
 object initialized with the specified display name and contact attributes.
     * @paramLabel displayName
     * @paramLabel handles
     * @paramLabel handleIdentifier
     */
    constructor(displayName: Swift.String, handles: Swift.String[], handleIdentifier: Swift.String);
    /**
     * A display name for the person.
     */
    displayName: Swift.String
    /**
     * An array of contact handles related to the person.
     */
    handles: Swift.String[]
    /**
     * A key that identifies the type of contact property represented by the person object’s handle.
     */
    handleIdentifier: Swift.String
    /**
     * The identifier for the contact associated with the person.
     */
    contactIdentifier: Swift.String
    /**
     * Returns a new 
 object initialized with the specified display name and contact attributes.
     */
    constructor();
}