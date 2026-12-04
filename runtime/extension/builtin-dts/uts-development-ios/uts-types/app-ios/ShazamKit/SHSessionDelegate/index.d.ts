import * as ShazamKit from 'ShazamKit';

/**
 * Methods that the session calls with the result of a match request.
 */
export interface SHSessionDelegate<SHSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the query signature doesn’t match an item in the catalog, or that there’s an error.
     * @paramLabel _
     * @paramLabel didFind
     */
    session<SHSessionDelegate>(param1: ShazamKit.SHSession, didFind: ShazamKit.SHMatch): void;
    /**
     * Tells the delegate that the query signature doesn’t match an item in the catalog, or that there’s an error.
     * @paramLabel _
     * @paramLabel didNotFindMatchFor
     * @paramLabel error
     */
    session<SHSessionDelegate>(param1: ShazamKit.SHSession, didNotFindMatchFor: ShazamKit.SHSignature, error: Error): void;
}