import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Security from 'Security';
import * as Foundation from 'Foundation';
import * as LocalAuthentication from 'LocalAuthentication';

/**
 * The private portion of an asymmetric key pair.
 */
export class LAPrivateKey extends ObjectiveC.NSObject{
    /**
     * The public key that corresponds with the private key in a key pair.
     */
    publicKey: LocalAuthentication.LAPublicKey
    /**
     * Generates a digital signature for the data you supply.
     * @paramLabel _
     * @paramLabel algorithm
     * @paramLabel completion
     */
    sign(param1: Foundation.Data, algorithm: Security.SecKeyAlgorithm, completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Generates a digital signature for the data you supply.
     * @paramLabel _
     * @paramLabel algorithm
     */
    sign(param1: Foundation.Data, algorithm: Security.SecKeyAlgorithm): Foundation.Data;
    /**
     * Checks whether the algorithm you supply is valid for signing data with the key.
     * @paramLabel using
     */
    canSign(using: Security.SecKeyAlgorithm): Swift.Bool;
    /**
     * Decrypts the data you supply with a given algorithm.
     * @paramLabel _
     * @paramLabel algorithm
     * @paramLabel completion
     */
    decrypt(param1: Foundation.Data, algorithm: Security.SecKeyAlgorithm, completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Decrypts the data you supply with a given algorithm.
     * @paramLabel _
     * @paramLabel algorithm
     */
    decrypt(param1: Foundation.Data, algorithm: Security.SecKeyAlgorithm): Foundation.Data;
    /**
     * Checks whether the algorithm you supply is valid for decrypting data with the key.
     * @paramLabel using
     */
    canDecrypt(using: Security.SecKeyAlgorithm): Swift.Bool;
    /**
     * Performs a Diffie-Hellman style key exchange operation.
     * @paramLabel publicKey
     * @paramLabel algorithm
     * @paramLabel parameters
     * @paramLabel completion
     */
    exchangeKeys(publicKey: Foundation.Data, algorithm: Security.SecKeyAlgorithm, parameters: , completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Performs a Diffie-Hellman style key exchange operation.
     * @paramLabel publicKey
     * @paramLabel algorithm
     * @paramLabel parameters
     */
    exchangeKeys(publicKey: Foundation.Data, algorithm: Security.SecKeyAlgorithm, parameters: ): Foundation.Data;
    /**
     * Checks whether the algorithm you supply is valid for performing key exchanges.
     * @paramLabel using
     */
    canExchangeKeys(using: Security.SecKeyAlgorithm): Swift.Bool;
}