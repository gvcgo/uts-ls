import SchemeInitData from '../../android/media/DrmInitData/SchemeInitData';
import Class from '../../java/lang/Class';
import UUID from '../../java/util/UUID';
export default class DrmInitData {
    public static class: Class<DrmInitData>;
    static SchemeInitData: typeof SchemeInitData;
    public constructor();
    public getSchemeInitDataCount(): number;
    public get(param0: UUID): SchemeInitData;
    public getSchemeInitDataAt(param0: number): SchemeInitData;
}
