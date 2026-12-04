import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as Swift from 'Swift';

/**
 * Cryptographic algorithms used by token keys.
 */
export class TKTokenKeyAlgorithm extends ObjectiveC.NSObject{
    /**
     * Returns whether the specified algorithm is the target operation algorithm.
     * @paramLabel _
     */
    isAlgorithm(param1: Security.SecKeyAlgorithm): Swift.Bool;
    /**
     * Whether the specified algorithm is the target operation algorithm, or one of the other algorithms used.
     * @paramLabel _
     */
    supportsAlgorithm(param1: Security.SecKeyAlgorithm): Swift.Bool;
}