import Executor from '../../java/util/concurrent/Executor';
import DataStallReport from '../../android/net/ConnectivityDiagnosticsManager/DataStallReport';
import Class from '../../java/lang/Class';
import ConnectivityReport from '../../android/net/ConnectivityDiagnosticsManager/ConnectivityReport';
import NetworkRequest from '../../android/net/NetworkRequest';
import ConnectivityDiagnosticsCallback from '../../android/net/ConnectivityDiagnosticsManager/ConnectivityDiagnosticsCallback';
export default class ConnectivityDiagnosticsManager {
    public static class: Class<ConnectivityDiagnosticsManager>;
    static ConnectivityReport: typeof ConnectivityReport;
    static ConnectivityDiagnosticsCallback: typeof ConnectivityDiagnosticsCallback;
    static DataStallReport: typeof DataStallReport;
    public constructor();
    public unregisterConnectivityDiagnosticsCallback(param0: ConnectivityDiagnosticsCallback): void;
    public registerConnectivityDiagnosticsCallback(param0: NetworkRequest, param1: Executor, param2: ConnectivityDiagnosticsCallback): void;
}
