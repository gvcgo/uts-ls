import CellIdentity from '../../../android/telephony/CellIdentity';
import Class from '../../../java/lang/Class';
export default interface RegistrationFailedListener {
    onRegistrationFailed(param0: CellIdentity, param1: string, param2: number, param3: number, param4: number): void;
}
