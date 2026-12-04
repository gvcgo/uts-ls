import Context from '../../android/content/Context';
import Uri from '../../android/net/Uri';
import AudioAttributes from '../../android/media/AudioAttributes';
import Class from '../../java/lang/Class';
export default class AsyncPlayer {
    public static class: Class<AsyncPlayer>;
    public constructor(param0: string);
    public play(param0: Context, param1: Uri, param2: boolean, param3: AudioAttributes): void;
    public play(param0: Context, param1: Uri, param2: boolean, param3: number): void;
    public stop(): void;
}
