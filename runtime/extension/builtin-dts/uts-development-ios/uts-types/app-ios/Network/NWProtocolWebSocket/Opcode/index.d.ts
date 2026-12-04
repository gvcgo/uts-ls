export namespace NWProtocolWebSocket{
    /**
     * Types of messages that you send and receive on a WebSocket connection.
     */
    export enum Opcode{
        cont,
        text,
        binary,
        close,
        ping,
        pong,
    }
}