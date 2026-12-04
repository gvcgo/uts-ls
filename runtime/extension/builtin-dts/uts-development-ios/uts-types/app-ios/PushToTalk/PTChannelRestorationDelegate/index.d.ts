import * as Foundation from 'Foundation';
import * as PushToTalk from 'PushToTalk';

export interface PTChannelRestorationDelegate<PTChannelRestorationDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel restoredChannelUUID
     */
    channelDescriptor<PTChannelRestorationDelegate>(restoredChannelUUID: Foundation.UUID): PushToTalk.PTChannelDescriptor;
}