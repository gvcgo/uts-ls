import * as ObjectiveC from 'ObjectiveC';
import * as PushToTalk from 'PushToTalk';

export class PTPushResult extends ObjectiveC.NSObject{
    static leaveChannel: PushToTalk.PTPushResult
    /**
     * @paramLabel _
     */
    static activeRemoteParticipant(param1: PushToTalk.PTParticipant): PushToTalk.PTPushResult;
}