import NetworkInfo from '../../../../../android/net/NetworkInfo';
import Class from '../../../../../java/lang/Class';
export default interface NetworkInfoListener {
    onNetworkInfoAvailable(param0: NetworkInfo): void;
}
