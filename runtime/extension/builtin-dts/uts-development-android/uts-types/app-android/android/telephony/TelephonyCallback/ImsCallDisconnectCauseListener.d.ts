import Class from '../../../java/lang/Class';
import ImsReasonInfo from '../../../android/telephony/ims/ImsReasonInfo';
export default interface ImsCallDisconnectCauseListener {
    onImsCallDisconnectCauseChanged(param0: ImsReasonInfo): void;
}
