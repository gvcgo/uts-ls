import * as CarKey from 'CarKey';

export namespace RemoteKeylessEntryEnduringAction{
    export class EnduringExecutionRequest{
        results(): CarKey.ExecutionStatus;
        stop(): void;
    }
}