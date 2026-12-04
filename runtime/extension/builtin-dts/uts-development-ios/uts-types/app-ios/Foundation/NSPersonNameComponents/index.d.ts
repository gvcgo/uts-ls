import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that manages the separate parts of a person's name, for use when you need reference semantics or other Foundation-specific behavior.
 */
export class NSPersonNameComponents extends ObjectiveC.NSObject{
    /**
     * The portion of a name’s full form of address that precedes the name itself 
.
     */
    namePrefix: Swift.String
    /**
     * Name bestowed upon an individual to differentiate them from other members of a group that share a family name 
.
     */
    givenName: Swift.String
    /**
     * Secondary name bestowed upon an individual to differentiate them from others that have the same given name 
.
     */
    middleName: Swift.String
    /**
     * Name bestowed upon an individual to denote membership in a group or family. 
.
     */
    familyName: Swift.String
    /**
     * The portion of a name’s full form of address that follows the name itself 
.
     */
    nameSuffix: Swift.String
    /**
     * Name substituted for the purposes of familiarity 
.
     */
    nickname: Swift.String
    /**
     * The phonetic representation name components of the receiver. 
     */
    phoneticRepresentation: Foundation.PersonNameComponents
    constructor();
}