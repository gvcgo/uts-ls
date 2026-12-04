export * from "./Message"
export * from "./CloseCode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A URL session task that communicates over the WebSockets protocol standard.
 */
export class URLSessionWebSocketTask extends Foundation.URLSessionTask{
    /**
     * Sends a ping frame from the client side, with a closure to receive the pong from the server endpoint.
     * @paramLabel pongReceiveHandler
     */
    sendPing(pongReceiveHandler: (param0: (Error))=> void): void;
    /**
     * Sends a close frame with the given close code and optional close reason.
     * @paramLabel with
     * @paramLabel reason
     */
    cancel(_with: Foundation.URLSessionWebSocketTask.CloseCode, reason: Foundation.Data): void;
    /**
     * The maximum number of bytes to buffer before the receive call fails with an error.
     */
    maximumMessageSize: Swift.Int
    /**
     * A code that indicates the reason a connection closed.
     */
    closeCode: Foundation.URLSessionWebSocketTask.CloseCode
    /**
     * A block of data that provides further information about why a connection closed.
     */
    closeReason: Foundation.Data
    /**
     * Sends a WebSocket message, receiving the result in a completion handler.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    send(param1: Foundation.URLSessionWebSocketTask.Message, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a WebSocket message, receiving the result in a completion handler.
     * @paramLabel _
     */
    send(param1: Foundation.URLSessionWebSocketTask.Message): void;
    /**
     * Reads a WebSocket message once all the frames of the message are available.
     * @paramLabel completionHandler
     */
    receive(completionHandler: (param0: (Swift.Result<Foundation.URLSessionWebSocketTask.Message, Error>))=> void): void;
    /**
     * Reads a WebSocket message once all the frames of the message are available.
     */
    receive(): Foundation.URLSessionWebSocketTask.Message;
}