import SliceSpec from '../../../../android/app/slice/SliceSpec';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Uri from '../../../../android/net/Uri';
import PendingIntent from '../../../../android/app/PendingIntent';
import RemoteInput from '../../../../android/app/RemoteInput';
import List from '../../../../java/util/List';
import Slice from '../../../../android/app/slice/Slice';
import Class from '../../../../java/lang/Class';
import Icon from '../../../../android/graphics/drawable/Icon';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Uri, param1: SliceSpec);
    public constructor(param0: Builder);
    public setCallerNeeded(param0: boolean): Builder;
    public addSubSlice(param0: Slice, param1: string): Builder;
    public addAction(param0: PendingIntent, param1: Slice, param2: string): Builder;
    public addIcon(param0: Icon, param1: string, param2: List<any>): Builder;
    public addHints(param0: List<any>): Builder;
    public addRemoteInput(param0: RemoteInput, param1: string, param2: List<any>): Builder;
    public addLong(param0: number, param1: string, param2: List<any>): Builder;
    public build(): Slice;
    public addText(param0: CharSequence, param1: string, param2: List<any>): Builder;
    public addInt(param0: number, param1: string, param2: List<any>): Builder;
    public addBundle(param0: Bundle, param1: string, param2: List<any>): Builder;
}
