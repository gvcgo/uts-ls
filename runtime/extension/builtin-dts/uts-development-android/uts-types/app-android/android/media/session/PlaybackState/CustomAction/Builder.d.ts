import Bundle from '../../../../../android/os/Bundle';
import CharSequence from '../../../../../java/lang/CharSequence';
import Class from '../../../../../java/lang/Class';
import CustomAction from '../../../../../android/media/session/PlaybackState/CustomAction';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: CharSequence, param2: number);
    public setExtras(param0: Bundle): Builder;
    public build(): CustomAction;
}
