import Bundle from '../../../android/os/Bundle';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import RemoteUserInfo from '../../../android/media/session/MediaSessionManager/RemoteUserInfo';
export default class ControllerInfo {
    public static class: Class<ControllerInfo>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getRemoteUserInfo(): RemoteUserInfo;
    public getConnectionHints(): Bundle;
    public getUid(): number;
    public getPackageName(): string;
    public hashCode(): number;
}
