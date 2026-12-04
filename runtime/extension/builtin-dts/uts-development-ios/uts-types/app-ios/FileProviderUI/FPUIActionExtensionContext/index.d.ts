import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as FileProviderUI from 'FileProviderUI';
import * as FileProvider from 'FileProvider';

/**
 * An extension context provided to File Provider UI extensions.
 */
export class FPUIActionExtensionContext extends Foundation.NSExtensionContext{
    /**
     * The identifier for the domain managed by the current file provider.
     */
    domainIdentifier: FileProvider.NSFileProviderDomainIdentifier
    /**
     * Marks the action as complete.
     */
    completeRequest(): void;
    /**
     * Cancels the action and returns the provided error.
     * @paramLabel withError
     */
    cancelRequest(withError: Error): void;
    constructor();
}