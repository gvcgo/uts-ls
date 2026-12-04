import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a structure.
 */
export class MTLStructType extends Metal.MTLType{
    /**
     * An array of objects that describe the fields in the struct. 
     */
    members: Metal.MTLStructMember[]
    /**
     * Provides a representation of a struct member.
     * @paramLabel _
     */
    memberByName(param1: Swift.String): Metal.MTLStructMember;
    constructor();
}