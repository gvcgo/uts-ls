import Limiter from '../../../../../android/media/audiofx/DynamicsProcessing/Limiter';
import Eq from '../../../../../android/media/audiofx/DynamicsProcessing/Eq';
import Channel from '../../../../../android/media/audiofx/DynamicsProcessing/Channel';
import Mbc from '../../../../../android/media/audiofx/DynamicsProcessing/Mbc';
import Config from '../../../../../android/media/audiofx/DynamicsProcessing/Config';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number, param1: number, param2: boolean, param3: number, param4: boolean, param5: number, param6: boolean, param7: number, param8: boolean);
    public setInputGainByChannelIndex(param0: number, param1: number): Builder;
    public setMbcByChannelIndex(param0: number, param1: Mbc): Builder;
    public setMbcAllChannelsTo(param0: Mbc): Builder;
    public setPreEqAllChannelsTo(param0: Eq): Builder;
    public setLimiterAllChannelsTo(param0: Limiter): Builder;
    public build(): Config;
    public setChannelTo(param0: number, param1: Channel): Builder;
    public setPreEqByChannelIndex(param0: number, param1: Eq): Builder;
    public setLimiterByChannelIndex(param0: number, param1: Limiter): Builder;
    public setInputGainAllChannelsTo(param0: number): Builder;
    public setPreferredFrameDuration(param0: number): Builder;
    public setPostEqByChannelIndex(param0: number, param1: Eq): Builder;
    public setPostEqAllChannelsTo(param0: Eq): Builder;
    public setAllChannelsTo(param0: Channel): Builder;
}
