import * as SwiftUI from 'SwiftUI';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ExtensionKit from 'ExtensionKit';

export class PrimitiveAppExtensionScene{
    /**
     * @paramLabel id
     * @paramLabel content
     * @paramLabel onConnection
     */
    constructor<Content>(id: Swift.String, content: (param0: void)=> Content, onConnection: (param0: (Foundation.NSXPCConnection))=> Swift.Bool);
    body: Swift.Never
    debugDescription: Swift.String
}