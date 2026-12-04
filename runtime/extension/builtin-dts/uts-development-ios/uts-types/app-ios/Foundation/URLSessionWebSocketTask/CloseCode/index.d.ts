export namespace URLSessionWebSocketTask{
    /**
     * A code that indicates why a WebSocket connection closed.
     */
    export enum CloseCode{
        invalid,
        normalClosure,
        goingAway,
        protocolError,
        unsupportedData,
        noStatusReceived,
        abnormalClosure,
        invalidFramePayloadData,
        policyViolation,
        messageTooBig,
        mandatoryExtensionMissing,
        internalServerError,
        tlsHandshakeFailure,
    }
}