import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The optional methods implemented by the delegate of a keyed unarchiver.
 */
export interface NSKeyedUnarchiverDelegate<NSKeyedUnarchiverDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that one object is being substituted for another.
     * @paramLabel _
     * @paramLabel cannotDecodeObjectOfClassName
     * @paramLabel originalClasses
     */
    unarchiver<NSKeyedUnarchiverDelegate>(param1: Foundation.NSKeyedUnarchiver, cannotDecodeObjectOfClassName: Swift.String, originalClasses: Swift.String[]): Swift.AnyObject.Type;
    /**
     * Informs the delegate that one object is being substituted for another.
     * @paramLabel _
     * @paramLabel didDecode
     */
    unarchiver<NSKeyedUnarchiverDelegate>(param1: Foundation.NSKeyedUnarchiver, didDecode: any): any;
    /**
     * Informs the delegate that one object is being substituted for another.
     * @paramLabel _
     * @paramLabel willReplace
     * @paramLabel with
     */
    unarchiver<NSKeyedUnarchiverDelegate>(param1: Foundation.NSKeyedUnarchiver, willReplace: any, _with: any): void;
    /**
     * Notifies the delegate that decoding is about to finish.
     * @paramLabel _
     */
    unarchiverWillFinish<NSKeyedUnarchiverDelegate>(param1: Foundation.NSKeyedUnarchiver): void;
    /**
     * Notifies the delegate that decoding has finished.
     * @paramLabel _
     */
    unarchiverDidFinish<NSKeyedUnarchiverDelegate>(param1: Foundation.NSKeyedUnarchiver): void;
}