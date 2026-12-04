import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CATransitionType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The layer’s content fades as it becomes visible or hidden.
     */
    static fade: QuartzCore.CATransitionType
    /**
     * The layer’s content slides into place over any existing content. The 
 are used with this transition.
     */
    static moveIn: QuartzCore.CATransitionType
    /**
     * The layer’s content pushes any existing content as it slides into place. The 
 are used with this transition. 
     */
    static push: QuartzCore.CATransitionType
    /**
     * The layer’s content is revealed gradually in the direction specified by the transition subtype. The 
 are used with this transition.
     */
    static reveal: QuartzCore.CATransitionType
}