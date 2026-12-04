import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Methods you use to generate PDF data that accompanies a user-requested screenshot.
 */
export interface UIScreenshotServiceDelegate<UIScreenshotServiceDelegate> extends NSObjectProtocol{
    /**
     * Generates a high-fidelity PDF version of the entire content in a given window scene. 
     * @paramLabel _
     * @paramLabel generatePDFRepresentationWithCompletion
     */
    screenshotService<UIScreenshotServiceDelegate>(param1: UIKit.UIScreenshotService, generatePDFRepresentationWithCompletion: (param0: [Foundation.Data, Swift.Int, CoreFoundation.CGRect])=> void): void;
    /**
     * @paramLabel _
     */
    screenshotServiceGeneratePDFRepresentation<UIScreenshotServiceDelegate>(param1: UIKit.UIScreenshotService): [Foundation.Data, Swift.Int, CoreFoundation.CGRect];
}