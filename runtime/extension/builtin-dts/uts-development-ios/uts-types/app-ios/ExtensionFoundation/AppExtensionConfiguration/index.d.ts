import * as ExtensionFoundation from 'ExtensionFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface AppExtensionConfiguration{
    /**
     * @paramLabel connection
     */
    accept<AppExtensionConfiguration>(connection: Foundation.NSXPCConnection): Swift.Bool;
}