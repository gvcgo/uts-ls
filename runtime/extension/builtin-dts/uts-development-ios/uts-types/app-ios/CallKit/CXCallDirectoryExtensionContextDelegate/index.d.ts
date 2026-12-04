import * as CallKit from 'CallKit';

/**
 * A collection of methods that are called by a Call Directory extension context object when a request fails.
 */
export interface CXCallDirectoryExtensionContextDelegate<CXCallDirectoryExtensionContextDelegate> extends NSObjectProtocol{
    /**
     * Called when a Call Directory app extension request fails.
     * @paramLabel for
     * @paramLabel withError
     */
    requestFailed<CXCallDirectoryExtensionContextDelegate>(_for: CallKit.CXCallDirectoryExtensionContext, withError: Error): void;
}