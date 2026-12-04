import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An animal identifier string.
 */
export class VNAnimalIdentifier{
    /**
     * Creates an identifier with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An animal identifier for dogs.
     */
    static dog: Vision.VNAnimalIdentifier
    /**
     * An animal identifier for cats.
     */
    static cat: Vision.VNAnimalIdentifier
}