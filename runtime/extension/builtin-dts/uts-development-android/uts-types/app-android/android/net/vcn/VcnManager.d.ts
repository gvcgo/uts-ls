import List from '../../../java/util/List';
import VcnStatusCallback from '../../../android/net/vcn/VcnManager/VcnStatusCallback';
import Executor from '../../../java/util/concurrent/Executor';
import VcnConfig from '../../../android/net/vcn/VcnConfig';
import ParcelUuid from '../../../android/os/ParcelUuid';
import Class from '../../../java/lang/Class';
export default class VcnManager {
    public static class: Class<VcnManager>;
    public static VCN_ERROR_CODE_NETWORK_ERROR: number;
    public static VCN_ERROR_CODE_INTERNAL_ERROR: number;
    public static VCN_STATUS_CODE_NOT_CONFIGURED: number;
    public static VCN_STATUS_CODE_ACTIVE: number;
    public static VCN_STATUS_CODE_SAFE_MODE: number;
    public static VCN_STATUS_CODE_INACTIVE: number;
    public static VCN_ERROR_CODE_CONFIG_ERROR: number;
    static VcnStatusCallback: typeof VcnStatusCallback;
    public constructor();
    public unregisterVcnStatusCallback(param0: VcnStatusCallback): void;
    public getConfiguredSubscriptionGroups(): List<any>;
    public setVcnConfig(param0: ParcelUuid, param1: VcnConfig): void;
    public clearVcnConfig(param0: ParcelUuid): void;
    public registerVcnStatusCallback(param0: ParcelUuid, param1: Executor, param2: VcnStatusCallback): void;
}
