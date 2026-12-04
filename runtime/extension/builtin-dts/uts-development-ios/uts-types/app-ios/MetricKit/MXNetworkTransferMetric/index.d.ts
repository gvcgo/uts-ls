import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about network transfers.
 */
export class MXNetworkTransferMetric extends MetricKit.MXMetric{
    /**
     * The total amount of data uploaded over the WiFi connection.
     */
    cumulativeWifiUpload: Foundation.Measurement<Foundation.UnitInformationStorage>
    /**
     * The total amount of data downloaded over the WiFi connection.
     */
    cumulativeWifiDownload: Foundation.Measurement<Foundation.UnitInformationStorage>
    /**
     * The total amount of data uploaded over the cellular connection.
     */
    cumulativeCellularUpload: Foundation.Measurement<Foundation.UnitInformationStorage>
    /**
     * The total amount of data downloaded over the cellular connection.
     */
    cumulativeCellularDownload: Foundation.Measurement<Foundation.UnitInformationStorage>
    constructor();
}