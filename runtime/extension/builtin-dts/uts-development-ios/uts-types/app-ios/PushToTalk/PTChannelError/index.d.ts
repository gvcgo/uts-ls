export * from "./Code"

import * as Swift from 'Swift';
import * as PushToTalk from 'PushToTalk';
import * as Foundation from 'Foundation';

export class PTChannelError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknown: PushToTalk.PTChannelError.Code
    static channelNotFound: PushToTalk.PTChannelError.Code
    static channelLimitReached: PushToTalk.PTChannelError.Code
    static callActive: PushToTalk.PTChannelError.Code
    static transmissionInProgress: PushToTalk.PTChannelError.Code
    static transmissionNotFound: PushToTalk.PTChannelError.Code
    static appNotForeground: PushToTalk.PTChannelError.Code
    static deviceManagementRestriction: PushToTalk.PTChannelError.Code
    static screenTimeRestriction: PushToTalk.PTChannelError.Code
    static transmissionNotAllowed: PushToTalk.PTChannelError.Code
}