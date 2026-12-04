import NfcEvent from '../../../android/nfc/NfcEvent';
import Class from '../../../java/lang/Class';
export default interface OnNdefPushCompleteCallback {
    onNdefPushComplete(param0: NfcEvent): void;
}
