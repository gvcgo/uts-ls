import * as CarKey from 'CarKey';

export namespace RemoteKeylessEntryAction{
    export class ExecutionRequest{
        results(): CarKey.ExecutionStatus;
    }
}