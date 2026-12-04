import * as PassKit from 'PassKit';

/**
 * The methods for responding to the life cycle events of a Secure Element pass.
 */
export interface PKAddSecureElementPassViewControllerDelegate<PKAddSecureElementPassViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when PassKit finishes adding a Secure Element pass.
     * @paramLabel _
     * @paramLabel didFinishAdding
     * @paramLabel error
     */
    addSecureElementPassViewController<PKAddSecureElementPassViewControllerDelegate>(param1: PassKit.PKAddSecureElementPassViewController, didFinishAdding: PassKit.PKSecureElementPass, error: Error): void;
    /**
     * Tells the delegate when PassKit finishes adding a Secure Element pass.
     * @paramLabel _
     * @paramLabel didFinishAddingSecureElementPasses
     * @paramLabel error
     */
    addSecureElementPassViewController<PKAddSecureElementPassViewControllerDelegate>(param1: PassKit.PKAddSecureElementPassViewController, didFinishAddingSecureElementPasses: PassKit.PKSecureElementPass[], error: Error): void;
}