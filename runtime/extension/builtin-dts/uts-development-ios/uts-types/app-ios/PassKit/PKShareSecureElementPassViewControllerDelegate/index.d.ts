import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

export interface PKShareSecureElementPassViewControllerDelegate<PKShareSecureElementPassViewControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didFinishWith
     */
    shareSecureElementPassViewController<PKShareSecureElementPassViewControllerDelegate>(param1: PassKit.PKShareSecureElementPassViewController, didFinishWith: PassKit.PKShareSecureElementPassResult): void;
    /**
     * @paramLabel _
     * @paramLabel didCreateShare
     * @paramLabel activationCode
     */
    shareSecureElementPassViewController<PKShareSecureElementPassViewControllerDelegate>(param1: PassKit.PKShareSecureElementPassViewController, didCreateShare: Foundation.URL, activationCode: Swift.String): void;
}