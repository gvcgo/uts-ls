import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ExtensionFoundation from 'ExtensionFoundation';
import * as ExtensionKit from 'ExtensionKit';

export class AppExtensionSceneConfiguration{
    /**
     * @paramLabel _
     * @paramLabel configuration
     */
    constructor<Content, Configuration>(param1: (param0: void)=> Content, configuration: Configuration);
    /**
     * @paramLabel _
     */
    constructor<Content>(param1: (param0: void)=> Content);
    /**
     * @paramLabel connection
     */
    accept(connection: Foundation.NSXPCConnection): Swift.Bool;
}