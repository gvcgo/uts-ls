import * as Foundation from 'Foundation';

/**
 * The optional methods implemented by the delegate of a keyed archiver.
 */
export interface NSKeyedArchiverDelegate<NSKeyedArchiverDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that one given object is being substituted for another given object.
     * @paramLabel _
     * @paramLabel willEncode
     */
    archiver<NSKeyedArchiverDelegate>(param1: Foundation.NSKeyedArchiver, willEncode: any): any;
    /**
     * Informs the delegate that one given object is being substituted for another given object.
     * @paramLabel _
     * @paramLabel didEncode
     */
    archiver<NSKeyedArchiverDelegate>(param1: Foundation.NSKeyedArchiver, didEncode: any): void;
    /**
     * Informs the delegate that one given object is being substituted for another given object.
     * @paramLabel _
     * @paramLabel willReplace
     * @paramLabel with
     */
    archiver<NSKeyedArchiverDelegate>(param1: Foundation.NSKeyedArchiver, willReplace: any, _with: any): void;
    /**
     * Notifies the delegate that encoding is about to finish.
     * @paramLabel _
     */
    archiverWillFinish<NSKeyedArchiverDelegate>(param1: Foundation.NSKeyedArchiver): void;
    /**
     * Notifies the delegate that encoding has finished.
     * @paramLabel _
     */
    archiverDidFinish<NSKeyedArchiverDelegate>(param1: Foundation.NSKeyedArchiver): void;
}