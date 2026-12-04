import * as Network from 'Network';
import * as Dispatch from 'Dispatch';

export namespace NWConnection{
    /**
     * An outstanding data transfer report that has yet to be collected.
     */
    export class PendingDataTransferReport{
        /**
         * Stops an outstanding data transfer report and delivers the result.
         * @paramLabel queue
         * @paramLabel completion
         */
        collect(queue: Dispatch.DispatchQueue, completion: (param0: (Network.NWConnection.DataTransferReport))=> void): void;
    }
}