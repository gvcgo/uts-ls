import * as Foundation from 'Foundation';
import * as PushToTalk from 'PushToTalk';

export interface PTChannelManagerDelegate<PTChannelManagerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didJoinChannel
     * @paramLabel reason
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, didJoinChannel: Foundation.UUID, reason: PushToTalk.PTChannelJoinReason): void;
    /**
     * @paramLabel _
     * @paramLabel didLeaveChannel
     * @paramLabel reason
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, didLeaveChannel: Foundation.UUID, reason: PushToTalk.PTChannelLeaveReason): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     * @paramLabel didBeginTransmittingFrom
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, channelUUID: Foundation.UUID, didBeginTransmittingFrom: PushToTalk.PTChannelTransmitRequestSource): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     * @paramLabel didEndTransmittingFrom
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, channelUUID: Foundation.UUID, didEndTransmittingFrom: PushToTalk.PTChannelTransmitRequestSource): void;
    /**
     * @paramLabel _
     * @paramLabel receivedEphemeralPushToken
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, receivedEphemeralPushToken: Foundation.Data): void;
    /**
     * @paramLabel channelManager
     * @paramLabel channelUUID
     * @paramLabel pushPayload
     */
    incomingPushResult<PTChannelManagerDelegate>(channelManager: PushToTalk.PTChannelManager, channelUUID: Foundation.UUID, pushPayload: ): PushToTalk.PTPushResult;
    /**
     * @paramLabel _
     * @paramLabel failedToJoinChannel
     * @paramLabel error
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, failedToJoinChannel: Foundation.UUID, error: Error): void;
    /**
     * @paramLabel _
     * @paramLabel failedToLeaveChannel
     * @paramLabel error
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, failedToLeaveChannel: Foundation.UUID, error: Error): void;
    /**
     * @paramLabel _
     * @paramLabel failedToBeginTransmittingInChannel
     * @paramLabel error
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, failedToBeginTransmittingInChannel: Foundation.UUID, error: Error): void;
    /**
     * @paramLabel _
     * @paramLabel failedToStopTransmittingInChannel
     * @paramLabel error
     */
    channelManager<PTChannelManagerDelegate>(param1: PushToTalk.PTChannelManager, failedToStopTransmittingInChannel: Foundation.UUID, error: Error): void;
}