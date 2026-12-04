import * as Foundation from 'Foundation';

/**
 * The interface an app extension uses to respond to a request from a host app.
 */
export interface NSExtensionRequestHandling<NSExtensionRequestHandling> extends NSObjectProtocol{
    /**
     * Tells the extension to prepare for a host app’s request.
     * @paramLabel with
     */
    beginRequest<NSExtensionRequestHandling>(_with: Foundation.NSExtensionContext): void;
}