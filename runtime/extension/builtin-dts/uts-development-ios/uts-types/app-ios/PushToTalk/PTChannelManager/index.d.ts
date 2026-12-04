import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PushToTalk from 'PushToTalk';

export class PTChannelManager extends ObjectiveC.NSObject{
    /**
     * @paramLabel delegate
     * @paramLabel restorationDelegate
     * @paramLabel completionHandler
     */
    static channelManager(delegate: PushToTalk.PTChannelManagerDelegate, restorationDelegate: PushToTalk.PTChannelRestorationDelegate, completionHandler: (param0: [PushToTalk.PTChannelManager, Error])=> void): void;
    /**
     * @paramLabel delegate
     * @paramLabel restorationDelegate
     */
    static channelManager(delegate: PushToTalk.PTChannelManagerDelegate, restorationDelegate: PushToTalk.PTChannelRestorationDelegate): PushToTalk.PTChannelManager;
    activeChannelUUID: Foundation.UUID
    /**
     * @paramLabel channelUUID
     * @paramLabel descriptor
     */
    requestJoinChannel(channelUUID: Foundation.UUID, descriptor: PushToTalk.PTChannelDescriptor): void;
    /**
     * @paramLabel channelUUID
     */
    requestBeginTransmitting(channelUUID: Foundation.UUID): void;
    /**
     * @paramLabel channelUUID
     */
    stopTransmitting(channelUUID: Foundation.UUID): void;
    /**
     * @paramLabel channelUUID
     */
    leaveChannel(channelUUID: Foundation.UUID): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     * @paramLabel completionHandler
     */
    setChannelDescriptor(param1: PushToTalk.PTChannelDescriptor, channelUUID: Foundation.UUID, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     */
    setChannelDescriptor(param1: PushToTalk.PTChannelDescriptor, channelUUID: Foundation.UUID): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     * @paramLabel completionHandler
     */
    setActiveRemoteParticipant(param1: PushToTalk.PTParticipant, channelUUID: Foundation.UUID, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     */
    setActiveRemoteParticipant(param1: PushToTalk.PTParticipant, channelUUID: Foundation.UUID): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     * @paramLabel completionHandler
     */
    setServiceStatus(param1: PushToTalk.PTServiceStatus, channelUUID: Foundation.UUID, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     */
    setServiceStatus(param1: PushToTalk.PTServiceStatus, channelUUID: Foundation.UUID): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     * @paramLabel completionHandler
     */
    setTransmissionMode(param1: PushToTalk.PTTransmissionMode, channelUUID: Foundation.UUID, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel channelUUID
     */
    setTransmissionMode(param1: PushToTalk.PTTransmissionMode, channelUUID: Foundation.UUID): void;
}