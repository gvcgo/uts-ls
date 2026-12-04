import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
import LocusId from '../../../android/content/LocusId';
import DirectAction from '../../../android/app/DirectAction';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public build(): DirectAction;
    public setLocusId(param0: LocusId): Builder;
    public setExtras(param0: Bundle): Builder;
}
