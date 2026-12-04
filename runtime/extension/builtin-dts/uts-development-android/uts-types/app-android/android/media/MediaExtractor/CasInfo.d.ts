import Class from '../../../java/lang/Class';
import Session from '../../../android/media/MediaCas/Session';
export default class CasInfo {
    public static class: Class<CasInfo>;
    public constructor();
    public getSession(): Session;
    public getSystemId(): number;
    public getPrivateData(): number[];
}
