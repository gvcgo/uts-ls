import * as Foundation from 'Foundation';

/**
 * The interface through which a user activity instance notifies its delegate of updates.
 */
export interface NSUserActivityDelegate<NSUserActivityDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that the user activity will be saved to be continued or persisted.
     * @paramLabel _
     */
    userActivityWillSave<NSUserActivityDelegate>(param1: Foundation.NSUserActivity): void;
    /**
     * Notifies the delegate that the user activity was continued on another device.
     * @paramLabel _
     */
    userActivityWasContinued<NSUserActivityDelegate>(param1: Foundation.NSUserActivity): void;
    /**
     * Notifies the user activity delegate that an input and output streams are available to open.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel outputStream
     */
    userActivity<NSUserActivityDelegate>(param1: Foundation.NSUserActivity, didReceive: Foundation.InputStream, outputStream: Foundation.OutputStream): void;
}