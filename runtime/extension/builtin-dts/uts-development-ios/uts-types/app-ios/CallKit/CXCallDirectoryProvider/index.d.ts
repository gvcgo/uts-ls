import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';

/**
 * The principal object for a Call Directory app extension for a host app.
 */
export class CXCallDirectoryProvider extends ObjectiveC.NSObject{
    /**
     * Tells the extension to prepare for a host app’s request.
     * @paramLabel with
     */
    beginRequest(_with: CallKit.CXCallDirectoryExtensionContext): void;
    constructor();
}