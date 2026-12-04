import GetWalletCardsResponse from '../../../android/service/quickaccesswallet/GetWalletCardsResponse';
import Class from '../../../java/lang/Class';
import GetWalletCardsError from '../../../android/service/quickaccesswallet/GetWalletCardsError';
export default interface GetWalletCardsCallback {
    onFailure(param0: GetWalletCardsError): void;
    onSuccess(param0: GetWalletCardsResponse): void;
}
