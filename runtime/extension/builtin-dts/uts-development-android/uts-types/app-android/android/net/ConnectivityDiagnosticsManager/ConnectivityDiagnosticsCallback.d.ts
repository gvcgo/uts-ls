import DataStallReport from '../../../android/net/ConnectivityDiagnosticsManager/DataStallReport';
import Class from '../../../java/lang/Class';
import Network from '../../../android/net/Network';
import ConnectivityReport from '../../../android/net/ConnectivityDiagnosticsManager/ConnectivityReport';
export default class ConnectivityDiagnosticsCallback {
    public static class: Class<ConnectivityDiagnosticsCallback>;
    public constructor();
    public onNetworkConnectivityReported(param0: Network, param1: boolean): void;
    public onDataStallSuspected(param0: DataStallReport): void;
    public onConnectivityReportAvailable(param0: ConnectivityReport): void;
}
