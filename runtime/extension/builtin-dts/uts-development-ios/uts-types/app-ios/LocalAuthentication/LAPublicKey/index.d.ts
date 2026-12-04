import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Security from 'Security';
import * as Foundation from 'Foundation';

/**
 * The public portion of an asymmetric key pair.
 */
export class LAPublicKey extends ObjectiveC.NSObject{
    /**
     * Exports the data that represents a public key.
     * @paramLabel completion
     */
    exportBytes(completion: (param0: [Foundation.Data, Error])=> void): void;
    bytes: Foundation.Data
    /**
     * Encrypts the data you supply with a given algorithm.
     * @paramLabel _
     * @paramLabel algorithm
     * @paramLabel completion
     */
    encrypt(param1: Foundation.Data, algorithm: Security.SecKeyAlgorithm, completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Encrypts the data you supply with a given algorithm.
     * @paramLabel _
     * @paramLabel algorithm
     */
    encrypt(param1: Foundation.Data, algorithm: Security.SecKeyAlgorithm): Foundation.Data;
    /**
     * Checks whether the algorithm you supply is valid for encrypting data with the key.
     * @paramLabel using
     */
    canEncrypt(using: Security.SecKeyAlgorithm): Swift.Bool;
    /**
     * Verifies a digital signature for the data you supply.
     * @paramLabel _
     * @paramLabel signature
     * @paramLabel algorithm
     * @paramLabel completion
     */
    verify(param1: Foundation.Data, signature: Foundation.Data, algorithm: Security.SecKeyAlgorithm, completion: (param0: (Error))=> void): void;
    /**
     * Verifies a digital signature for the data you supply.
     * @paramLabel _
     * @paramLabel signature
     * @paramLabel algorithm
     */
    verify(param1: Foundation.Data, signature: Foundation.Data, algorithm: Security.SecKeyAlgorithm): void;
    /**
     * Checks whether the algorithm you supply is valid for verifying signatures with the key.
     * @paramLabel using
     */
    canVerify(using: Security.SecKeyAlgorithm): Swift.Bool;
}