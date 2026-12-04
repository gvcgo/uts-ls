import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The interface that a session instance delegate implements to respond to token session authentication events.
 */
export interface TKTokenSessionDelegate<TKTokenSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to perform a key exchange using the specified key and algorithm.
     * @paramLabel _
     * @paramLabel beginAuthFor
     * @paramLabel constraint
     */
    tokenSession<TKTokenSessionDelegate>(param1: CryptoTokenKit.TKTokenSession, beginAuthFor: CryptoTokenKit.TKTokenOperation, constraint: any): CryptoTokenKit.TKTokenAuthOperation;
    /**
     * Tells the delegate to perform a key exchange using the specified key and algorithm.
     * @paramLabel _
     * @paramLabel supports
     * @paramLabel keyObjectID
     * @paramLabel algorithm
     */
    tokenSession<TKTokenSessionDelegate>(param1: CryptoTokenKit.TKTokenSession, supports: CryptoTokenKit.TKTokenOperation, keyObjectID: any, algorithm: CryptoTokenKit.TKTokenKeyAlgorithm): Swift.Bool;
    /**
     * Tells the delegate to perform a key exchange using the specified key and algorithm.
     * @paramLabel _
     * @paramLabel sign
     * @paramLabel keyObjectID
     * @paramLabel algorithm
     */
    tokenSession<TKTokenSessionDelegate>(param1: CryptoTokenKit.TKTokenSession, sign: Foundation.Data, keyObjectID: any, algorithm: CryptoTokenKit.TKTokenKeyAlgorithm): Foundation.Data;
    /**
     * Tells the delegate to perform a key exchange using the specified key and algorithm.
     * @paramLabel _
     * @paramLabel decrypt
     * @paramLabel keyObjectID
     * @paramLabel algorithm
     */
    tokenSession<TKTokenSessionDelegate>(param1: CryptoTokenKit.TKTokenSession, decrypt: Foundation.Data, keyObjectID: any, algorithm: CryptoTokenKit.TKTokenKeyAlgorithm): Foundation.Data;
    /**
     * Tells the delegate to perform a key exchange using the specified key and algorithm.
     * @paramLabel _
     * @paramLabel performKeyExchange
     * @paramLabel keyObjectID
     * @paramLabel algorithm
     * @paramLabel parameters
     */
    tokenSession<TKTokenSessionDelegate>(param1: CryptoTokenKit.TKTokenSession, performKeyExchange: Foundation.Data, keyObjectID: any, algorithm: CryptoTokenKit.TKTokenKeyAlgorithm, parameters: CryptoTokenKit.TKTokenKeyExchangeParameters): Foundation.Data;
}