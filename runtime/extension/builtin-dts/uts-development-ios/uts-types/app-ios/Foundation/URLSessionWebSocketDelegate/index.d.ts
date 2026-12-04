import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that defines methods that URL session instances call on their delegates to handle task-level events specific to WebSocket tasks.
 */
export interface URLSessionWebSocketDelegate<URLSessionWebSocketDelegate> extends URLSessionTaskDelegate, URLSessionDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that the WebSocket task received a close frame from the server endpoint, optionally including a close code and reason from the server.
     * @paramLabel _
     * @paramLabel webSocketTask
     * @paramLabel didOpenWithProtocol
     */
    urlSession<URLSessionWebSocketDelegate>(param1: Foundation.URLSession, webSocketTask: Foundation.URLSessionWebSocketTask, didOpenWithProtocol: Swift.String): void;
    /**
     * Tells the delegate that the WebSocket task received a close frame from the server endpoint, optionally including a close code and reason from the server.
     * @paramLabel _
     * @paramLabel webSocketTask
     * @paramLabel didCloseWith
     * @paramLabel reason
     */
    urlSession<URLSessionWebSocketDelegate>(param1: Foundation.URLSession, webSocketTask: Foundation.URLSessionWebSocketTask, didCloseWith: Foundation.URLSessionWebSocketTask.CloseCode, reason: Foundation.Data): void;
}