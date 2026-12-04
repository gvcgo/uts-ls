export namespace PTChannelError{
    export enum Code{
        unknown,
        channelNotFound,
        channelLimitReached,
        callActive,
        transmissionInProgress,
        transmissionNotFound,
        appNotForeground,
        deviceManagementRestriction,
        screenTimeRestriction,
        transmissionNotAllowed,
    }
}