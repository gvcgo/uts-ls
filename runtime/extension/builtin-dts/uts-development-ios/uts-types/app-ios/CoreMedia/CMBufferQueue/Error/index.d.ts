import * as Foundation from 'Foundation';

export namespace CMBufferQueue{
    export class Error{
        static allocationFailed: Foundation.NSError
        static requiredParameterMissing: Foundation.NSError
        static invalidCMBufferCallbacksStruct: Foundation.NSError
        static enqueueAfterEndOfData: Foundation.NSError
        static queueIsFull: Foundation.NSError
        static badTriggerDuration: Foundation.NSError
        static cannotModifyQueueFromTriggerCallback: Foundation.NSError
        static invalidTriggerCondition: Foundation.NSError
        static invalidTriggerToken: Foundation.NSError
        static invalidBuffer: Foundation.NSError
    }
}