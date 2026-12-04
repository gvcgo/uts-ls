export * from "./PathReport"

import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWConnection{
    /**
     * A report that provides metrics about data being sent and received on a connection.
     */
    export class DataTransferReport{
        /**
         * The description of the report.
         */
        debugDescription: Swift.String
        /**
         * The duration of the data transfer report, from when it was started to when it was collected.
         */
        duration: Swift.Double
        /**
         * A report that sums counts across all network paths.
         */
        aggregatePathReport: Network.NWConnection.DataTransferReport.PathReport
        /**
         * An array of reports for each network path the connection used.
         */
        pathReports: Network.NWConnection.DataTransferReport.PathReport[]
    }
}