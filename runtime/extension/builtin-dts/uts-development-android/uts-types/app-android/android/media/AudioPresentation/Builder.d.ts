import AudioPresentation from '../../../android/media/AudioPresentation';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public setMasteringIndication(param0: number): Builder;
    public setHasSpokenSubtitles(param0: boolean): Builder;
    public setProgramId(param0: number): Builder;
    public setLabels(param0: Map<any, any>): Builder;
    public setHasAudioDescription(param0: boolean): Builder;
    public setLocale(param0: ULocale): Builder;
    public setHasDialogueEnhancement(param0: boolean): Builder;
    public build(): AudioPresentation;
}
