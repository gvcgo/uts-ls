import List from '../../../java/util/List';
import Service from '../../../android/app/Service';
import Set from '../../../java/util/Set';
import SynthesisCallback from '../../../android/speech/tts/SynthesisCallback';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import SynthesisRequest from '../../../android/speech/tts/SynthesisRequest';
import IBinder from '../../../android/os/IBinder';
export default class TextToSpeechService extends Service {
    public static class: Class<TextToSpeechService>;
    public constructor();
    public onLoadVoice(param0: string): number;
    public onIsValidVoiceName(param0: string): number;
    protected onGetLanguage(): string[];
    public onCreate(): void;
    protected onGetFeaturesForLanguage(param0: string, param1: string, param2: string): Set<any>;
    public onBind(param0: Intent): IBinder;
    public onDestroy(): void;
    protected onIsLanguageAvailable(param0: string, param1: string, param2: string): number;
    protected onSynthesizeText(param0: SynthesisRequest, param1: SynthesisCallback): void;
    protected onStop(): void;
    protected onLoadLanguage(param0: string, param1: string, param2: string): number;
    public onGetVoices(): List<any>;
    public onGetDefaultVoiceNameFor(param0: string, param1: string, param2: string): string;
}
