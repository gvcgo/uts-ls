import * as Swift from 'Swift';

export interface LosslessStringConvertible<LosslessStringConvertible> extends CustomStringConvertible{
    /**
     * Instantiates an instance of the conforming type from a string
 
representation.
     * @paramLabel _
     */
    constructor<LosslessStringConvertible>(param1: Swift.String);
}