import WalletServiceEvent from '../../../android/service/quickaccesswallet/WalletServiceEvent';
import Service from '../../../android/app/Service';
import SelectWalletCardRequest from '../../../android/service/quickaccesswallet/SelectWalletCardRequest';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import GetWalletCardsCallback from '../../../android/service/quickaccesswallet/GetWalletCardsCallback';
import IBinder from '../../../android/os/IBinder';
import GetWalletCardsRequest from '../../../android/service/quickaccesswallet/GetWalletCardsRequest';
export default class QuickAccessWalletService extends Service {
    public static class: Class<QuickAccessWalletService>;
    public static SERVICE_INTERFACE: string;
    public static ACTION_VIEW_WALLET_SETTINGS: string;
    public static SERVICE_META_DATA: string;
    public static ACTION_VIEW_WALLET: string;
    public constructor();
    public onWalletCardSelected(param0: SelectWalletCardRequest): void;
    public onWalletDismissed(): void;
    public sendWalletServiceEvent(param0: WalletServiceEvent): void;
    public onWalletCardsRequested(param0: GetWalletCardsRequest, param1: GetWalletCardsCallback): void;
    public onBind(param0: Intent): IBinder;
}
