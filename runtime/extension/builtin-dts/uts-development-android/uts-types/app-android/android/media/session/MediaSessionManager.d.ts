import List from '../../../java/util/List';
import OnActiveSessionsChangedListener from '../../../android/media/session/MediaSessionManager/OnActiveSessionsChangedListener';
import OnSession2TokensChangedListener from '../../../android/media/session/MediaSessionManager/OnSession2TokensChangedListener';
import Session2Token from '../../../android/media/Session2Token';
import ComponentName from '../../../android/content/ComponentName';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
import RemoteUserInfo from '../../../android/media/session/MediaSessionManager/RemoteUserInfo';
export default class MediaSessionManager {
    public static class: Class<MediaSessionManager>;
    static OnSession2TokensChangedListener: typeof OnSession2TokensChangedListener;
    static OnActiveSessionsChangedListener: typeof OnActiveSessionsChangedListener;
    static RemoteUserInfo: typeof RemoteUserInfo;
    public constructor();
    public removeOnActiveSessionsChangedListener(param0: OnActiveSessionsChangedListener): void;
    public addOnActiveSessionsChangedListener(param0: OnActiveSessionsChangedListener, param1: ComponentName, param2: Handler): void;
    public addOnSession2TokensChangedListener(param0: OnSession2TokensChangedListener, param1: Handler): void;
    public addOnActiveSessionsChangedListener(param0: OnActiveSessionsChangedListener, param1: ComponentName): void;
    public isTrustedForMediaControl(param0: RemoteUserInfo): boolean;
    public removeOnSession2TokensChangedListener(param0: OnSession2TokensChangedListener): void;
    public getActiveSessions(param0: ComponentName): List<any>;
    public notifySession2Created(param0: Session2Token): void;
    public addOnSession2TokensChangedListener(param0: OnSession2TokensChangedListener): void;
    public getSession2Tokens(): List<any>;
}
