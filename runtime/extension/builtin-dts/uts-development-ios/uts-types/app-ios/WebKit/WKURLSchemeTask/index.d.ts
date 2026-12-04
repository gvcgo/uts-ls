import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';

export interface WKURLSchemeTask<WKURLSchemeTask> extends NSObjectProtocol{
    request: Foundation.URLRequest
    /**
     * @paramLabel _
     */
    didReceive<WKURLSchemeTask>(param1: Foundation.URLResponse): void;
    /**
     * @paramLabel _
     */
    didReceive<WKURLSchemeTask>(param1: Foundation.Data): void;
    didFinish<WKURLSchemeTask>(): void;
    /**
     * @paramLabel _
     */
    didFailWithError<WKURLSchemeTask>(param1: Error): void;
}